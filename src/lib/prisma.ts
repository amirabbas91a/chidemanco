import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  Pool,
  type PoolClient,
  type QueryArrayConfig,
  type QueryArrayResult,
  type QueryConfig,
  type QueryConfigValues,
  type QueryResult,
  type QueryResultRow,
  type Submittable,
} from "pg";

const CF_CTX_SYM = Symbol.for("__cloudflare-context__");
const REQ_POOLS_SYM = Symbol.for("__chidemanco_req_pools__");

type CloudflareStore = {
  env?: Record<string, unknown>;
  ctx?: object;
};

type GlobalWithPrisma = typeof globalThis & {
  prisma?: PrismaClient;
  [CF_CTX_SYM]?: CloudflareStore;
  [REQ_POOLS_SYM]?: WeakMap<object, Pool>;
};

const g = globalThis as GlobalWithPrisma;

function resolveConnectionString(cfStore?: CloudflareStore): string {
  const envUrl =
    (typeof cfStore?.env?.DATABASE_URL === "string" && cfStore.env.DATABASE_URL) ||
    (typeof cfStore?.env?.POSTGRES_PRISMA_URL === "string" && cfStore.env.POSTGRES_PRISMA_URL);
  return (
    envUrl ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    "postgresql://postgres:postgres@localhost:5432/placeholder"
  );
}

/**
 * استخر اتصال ایزوله برای هر درخواست در Cloudflare Workers:
 * در workerd هر سوکت TCP متعلق به IoContext همان درخواست است؛ بنابراین
 * استفاده از یک pg.Pool مشترک بین درخواست‌ها باعث خطای 1101/hang می‌شود.
 * این کلاس هر کوئری/تراکنش را به pg.Pool اختصاصی همان درخواست هدایت می‌کند.
 */
class RequestScopedPool extends Pool {
  private fallbackPool: Pool | undefined;

  constructor() {
    // مقدار idleTimeoutMillis=0 از ثبت هرگونه تایمر در استخر پایه جلوگیری می‌کند
    super({
      connectionString: "postgresql://postgres:postgres@localhost:5432/placeholder",
      max: 1,
      idleTimeoutMillis: 0,
    });
  }

  private getActivePool(): Pool {
    const cfStore = g[CF_CTX_SYM];
    const connectionString = resolveConnectionString(cfStore);

    if (cfStore) {
      let reqPools = g[REQ_POOLS_SYM];
      if (!reqPools) {
        reqPools = new WeakMap<object, Pool>();
        g[REQ_POOLS_SYM] = reqPools;
      }

      const key = cfStore.ctx ?? cfStore;
      let pool = reqPools.get(key);
      if (!pool || pool.ending || pool.ended) {
        const createdPool = new Pool({
          connectionString,
          max: 3,
          idleTimeoutMillis: 1000,
          connectionTimeoutMillis: 10000,
          allowExitOnIdle: true,
        });
        createdPool.on("error", (err: Error) => {
          if (
            createdPool.ending ||
            createdPool.ended ||
            err.message === "This socket has been closed."
          ) {
            return;
          }
          console.error(JSON.stringify({ message: "pg request pool error", error: err.message }));
        });
        pool = createdPool;
        reqPools.set(key, pool);
      }
      return pool;
    }

    if (!this.fallbackPool || this.fallbackPool.ending || this.fallbackPool.ended) {
      const fbPool = new Pool({
        connectionString,
        max: 5,
        idleTimeoutMillis: 10000,
        connectionTimeoutMillis: 10000,
      });
      fbPool.on("error", (err: Error) => {
        if (fbPool.ending || fbPool.ended || err.message === "This socket has been closed.") {
          return;
        }
        console.error(JSON.stringify({ message: "pg fallback pool error", error: err.message }));
      });
      this.fallbackPool = fbPool;
    }
    return this.fallbackPool;
  }

  override connect(): Promise<PoolClient>;
  override connect(
    callback: (
      err: Error | undefined,
      client: PoolClient | undefined,
      done: (release?: unknown) => void
    ) => void
  ): void;
  override connect(
    callback?: (
      err: Error | undefined,
      client: PoolClient | undefined,
      done: (release?: unknown) => void
    ) => void
  ): Promise<PoolClient> | void {
    const pool = this.getActivePool();
    if (callback) {
      return pool.connect(callback);
    }
    return pool.connect();
  }

  override query<T extends Submittable>(queryStream: T): T;
  override query<R extends unknown[] = unknown[], I = unknown[]>(
    queryConfig: QueryArrayConfig<I>,
    values?: QueryConfigValues<I>
  ): Promise<QueryArrayResult<R>>;
  override query<R extends QueryResultRow = QueryResultRow, I = unknown[]>(
    queryConfig: QueryConfig<I>
  ): Promise<QueryResult<R>>;
  override query<R extends QueryResultRow = QueryResultRow, I = unknown[]>(
    queryTextOrConfig: string | QueryConfig<I>,
    values?: QueryConfigValues<I>
  ): Promise<QueryResult<R>>;
  override query<R extends unknown[] = unknown[], I = unknown[]>(
    queryConfig: QueryArrayConfig<I>,
    callback: (err: Error, result: QueryArrayResult<R>) => void
  ): void;
  override query<R extends QueryResultRow = QueryResultRow, I = unknown[]>(
    queryTextOrConfig: string | QueryConfig<I>,
    callback: (err: Error, result: QueryResult<R>) => void
  ): void;
  override query<R extends QueryResultRow = QueryResultRow, I = unknown[]>(
    queryText: string,
    values: QueryConfigValues<I>,
    callback: (err: Error, result: QueryResult<R>) => void
  ): void;
  override query(...args: unknown[]): unknown {
    const pool = this.getActivePool();
    return (pool.query as (...a: unknown[]) => unknown)(...args);
  }

  override end(): Promise<void>;
  override end(callback: () => void): void;
  override end(callback?: () => void): Promise<void> | void {
    const cfStore = g[CF_CTX_SYM];
    if (cfStore) {
      const reqPools = g[REQ_POOLS_SYM];
      const key = cfStore.ctx ?? cfStore;
      const pool = reqPools?.get(key);
      if (pool) {
        reqPools?.delete(key);
        if (!pool.ending && !pool.ended) {
          return callback ? pool.end(callback) : pool.end();
        }
      }
      if (callback) {
        callback();
        return;
      }
      return Promise.resolve();
    }

    const fb = this.fallbackPool;
    this.fallbackPool = undefined;
    if (fb && !fb.ending && !fb.ended) {
      return callback ? fb.end(callback) : fb.end();
    }
    if (callback) {
      callback();
      return;
    }
    return Promise.resolve();
  }
}

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaPg(new RequestScopedPool());
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = g.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") g.prisma = prisma;
