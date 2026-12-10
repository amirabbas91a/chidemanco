// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- generated at build time by @opennextjs/cloudflare
import openNextWorker from "./.open-next/worker.js";

type CfCache = {
  match(req: Request): Promise<Response | undefined>;
  put(req: Request, res: Response): Promise<void>;
};

type ExecutionCtx = {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
};

type PoolLike = {
  end(): Promise<void>;
  ending?: boolean;
  ended?: boolean;
};

const REQ_POOLS_SYM = Symbol.for("__chidemanco_req_pools__");

const PRIVATE_PREFIXES = [
  "/admin",
  "/account",
  "/cart",
  "/checkout",
  "/login",
  "/register",
  "/track",
  "/api/",
  "/_next/",
];

function isPublicHtmlPath(pathname: string): boolean {
  for (const prefix of PRIVATE_PREFIXES) {
    if (pathname.startsWith(prefix)) return false;
  }
  return true;
}

async function cleanupRequestPool(ctx: object): Promise<void> {
  const g = globalThis as Record<symbol, unknown>;
  const reqPools = g[REQ_POOLS_SYM] as WeakMap<object, PoolLike> | undefined;
  if (!reqPools) return;
  const pool = reqPools.get(ctx);
  if (!pool) return;
  reqPools.delete(ctx);
  if (pool.ending || pool.ended) return;
  await Promise.race([
    pool.end().catch(() => {}),
    new Promise<void>((resolve) => setTimeout(resolve, 2000)),
  ]);
}

function withPoolCleanup(res: Response, ctx: ExecutionCtx): Response {
  if (!res.body || res.status === 101 || res.status === 204 || res.status === 304) {
    ctx.waitUntil(cleanupRequestPool(ctx));
    return res;
  }
  const { readable, writable } = new TransformStream();
  ctx.waitUntil(
    res.body
      .pipeTo(writable)
      .catch(() => {})
      .finally(() => cleanupRequestPool(ctx))
  );
  return new Response(readable, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers,
  });
}

const worker = {
  async fetch(request: Request, env: unknown, ctx: ExecutionCtx): Promise<Response> {
    const url = new URL(request.url);
    try {
      const method = request.method;
      if (method !== "GET") {
        const rawRes: Response = await openNextWorker.fetch(request, env, ctx);
        return withPoolCleanup(rawRes, ctx);
      }

      const cache = (globalThis as unknown as { caches?: { default?: CfCache } }).caches?.default;

      // 1) کش لبه‌ای دائمی برای تصاویر /api/media/*
      if (cache && url.pathname.startsWith("/api/media/")) {
        const cacheKey = new Request(url.toString(), { method: "GET" });
        let cached: Response | undefined;
        try {
          cached = await cache.match(cacheKey);
        } catch {
          cached = undefined;
        }
        if (cached) {
          const hit = new Response(cached.body, cached);
          hit.headers.set("X-Edge-Cache", "HIT");
          return hit;
        }

        const rawRes: Response = await openNextWorker.fetch(request, env, ctx);
        const res = withPoolCleanup(rawRes, ctx);
        if (res.status === 200) {
          const cacheHeaders = new Headers(res.headers);
          cacheHeaders.delete("set-cookie");
          cacheHeaders.set("Cache-Control", "public, max-age=31536000, immutable");
          const cacheable = new Response(res.body, { status: 200, headers: cacheHeaders });
          ctx.waitUntil(
            cache.put(cacheKey, cacheable.clone()).catch((err) => {
              console.error(
                JSON.stringify({
                  message: "cache.put failed",
                  path: url.pathname,
                  error: err instanceof Error ? err.message : String(err),
                })
              );
            })
          );
          const clientHeaders = new Headers(cacheHeaders);
          clientHeaders.set("X-Edge-Cache", "MISS");
          return new Response(cacheable.body, { status: 200, headers: clientHeaders });
        }
        return res;
      }

      // 2) کش لبه‌ای کوتاه‌مدت (۱۲۰ ثانیه) برای صفحات عمومی HTML کاربران مهمان
      const cookie = request.headers.get("cookie") || "";
      const isRsc =
        request.headers.has("rsc") ||
        request.headers.has("next-router-state-tree") ||
        request.headers.has("next-router-prefetch");
      const accept = request.headers.get("accept") || "";
      const isHtmlReq =
        !isRsc && (accept.includes("text/html") || accept === "*/*" || accept === "");

      if (
        cache &&
        isHtmlReq &&
        !cookie.includes("chd_session") &&
        isPublicHtmlPath(url.pathname) &&
        url.hostname === "www.chidemanco.ir"
      ) {
        const cacheKey = new Request(url.toString(), { method: "GET" });
        let cached: Response | undefined;
        try {
          cached = await cache.match(cacheKey);
        } catch {
          cached = undefined;
        }
        if (cached) {
          const hitHeaders = new Headers(cached.headers);
          hitHeaders.set("Cache-Control", "public, max-age=0, must-revalidate");
          hitHeaders.set("Vary", "RSC, Next-Router-State-Tree, Next-Router-Prefetch");
          hitHeaders.set("X-Edge-Cache", "HIT");
          return new Response(cached.body, {
            status: cached.status,
            statusText: cached.statusText,
            headers: hitHeaders,
          });
        }

        const rawRes: Response = await openNextWorker.fetch(request, env, ctx);
        const res = withPoolCleanup(rawRes, ctx);
        const ct = res.headers.get("content-type") || "";
        if (res.status === 200 && ct.includes("text/html") && !res.headers.has("set-cookie")) {
          const cacheHeaders = new Headers(res.headers);
          cacheHeaders.set("Cache-Control", "public, max-age=120, s-maxage=120");
          cacheHeaders.delete("vary");
          const cacheable = new Response(res.body, { status: 200, headers: cacheHeaders });
          ctx.waitUntil(
            cache.put(cacheKey, cacheable.clone()).catch((err) => {
              console.error(
                JSON.stringify({
                  message: "cache.put failed",
                  path: url.pathname,
                  error: err instanceof Error ? err.message : String(err),
                })
              );
            })
          );
          const clientHeaders = new Headers(res.headers);
          clientHeaders.set("Cache-Control", "public, max-age=0, must-revalidate");
          clientHeaders.set("Vary", "RSC, Next-Router-State-Tree, Next-Router-Prefetch");
          clientHeaders.set("X-Edge-Cache", "MISS");
          return new Response(cacheable.body, { status: 200, headers: clientHeaders });
        }
        return res;
      }

      const rawRes: Response = await openNextWorker.fetch(request, env, ctx);
      return withPoolCleanup(rawRes, ctx);
    } catch (err) {
      ctx.waitUntil(cleanupRequestPool(ctx));
      const message = err instanceof Error ? err.message : String(err);
      console.error(
        JSON.stringify({
          message: "worker unhandled error",
          method: request.method,
          path: url.pathname,
          error: message,
        })
      );
      if (url.pathname.startsWith("/api/")) {
        return new Response(JSON.stringify({ error: "خطای داخلی سرور" }), {
          status: 500,
          headers: { "Content-Type": "application/json; charset=utf-8" },
        });
      }
      return new Response("خطای موقت در سرور. لطفاً صفحه را مجدداً بارگذاری کنید.", {
        status: 500,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
  },
};

export default worker;
