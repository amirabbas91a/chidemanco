// @ts-expect-error -- generated at build time by @opennextjs/cloudflare
import openNextWorker from "./.open-next/worker.js";

type CfCache = {
  match(req: Request): Promise<Response | undefined>;
  put(req: Request, res: Response): Promise<void>;
};

type ExecutionCtx = {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
};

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

const worker = {
  async fetch(request: Request, env: unknown, ctx: ExecutionCtx): Promise<Response> {
    const method = request.method;
    if (method !== "GET") {
      return openNextWorker.fetch(request, env, ctx);
    }

    const url = new URL(request.url);
    const cache = (globalThis as unknown as { caches?: { default?: CfCache } }).caches?.default;

    // 1) کش لبه‌ای دائمی برای تصاویر /api/media/*
    if (cache && url.pathname.startsWith("/api/media/")) {
      const cacheKey = new Request(url.toString(), { method: "GET" });
      const cached = await cache.match(cacheKey);
      if (cached) {
        const hit = new Response(cached.body, cached);
        hit.headers.set("X-Edge-Cache", "HIT");
        return hit;
      }

      const res: Response = await openNextWorker.fetch(request, env, ctx);
      if (res.status === 200) {
        const headers = new Headers(res.headers);
        headers.delete("set-cookie");
        headers.set("Cache-Control", "public, max-age=31536000, immutable");
        const [bodyForClient, bodyForCache] = res.body ? res.body.tee() : [null, null];
        const toCache = new Response(bodyForCache, { status: 200, headers });
        ctx.waitUntil(cache.put(cacheKey, toCache));
        const clientHeaders = new Headers(headers);
        clientHeaders.set("X-Edge-Cache", "MISS");
        return new Response(bodyForClient, { status: 200, headers: clientHeaders });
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
    const isHtmlReq = !isRsc && (accept.includes("text/html") || accept === "*/*" || accept === "");

    if (
      cache &&
      isHtmlReq &&
      !cookie.includes("chd_session") &&
      isPublicHtmlPath(url.pathname) &&
      url.hostname === "www.chidemanco.ir"
    ) {
      const cacheKey = new Request(url.toString(), { method: "GET" });
      const cached = await cache.match(cacheKey);
      if (cached) {
        const hit = new Response(cached.body, cached);
        hit.headers.set("X-Edge-Cache", "HIT");
        return hit;
      }

      const res: Response = await openNextWorker.fetch(request, env, ctx);
      const ct = res.headers.get("content-type") || "";
      if (res.status === 200 && ct.includes("text/html") && !res.headers.has("set-cookie")) {
        const headers = new Headers(res.headers);
        headers.set("Cache-Control", "public, max-age=60, s-maxage=120");
        headers.delete("vary");
        const [bodyForClient, bodyForCache] = res.body ? res.body.tee() : [null, null];
        const toCache = new Response(bodyForCache, { status: 200, headers });
        ctx.waitUntil(cache.put(cacheKey, toCache));
        const clientHeaders = new Headers(headers);
        clientHeaders.set("X-Edge-Cache", "MISS");
        return new Response(bodyForClient, { status: 200, headers: clientHeaders });
      }
      return res;
    }

    return openNextWorker.fetch(request, env, ctx);
  },
};

export default worker;
