import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

type CfCacheStorage = {
  default?: {
    match(req: Request): Promise<Response | undefined>;
    put(req: Request, res: Response): Promise<void>;
  };
};

/** سرو فایل‌های آپلود شده‌ای که در پایگاه داده ذخیره شده‌اند + کش لبه‌ای کلادفلر */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // بررسی کش لبه‌ای کلادفلر (Cloudflare Edge Cache)
  const cfCache = (globalThis as unknown as { caches?: CfCacheStorage }).caches?.default;
  const cacheKey = new Request(req.url, { method: "GET" });
  if (cfCache) {
    try {
      const cached = await cfCache.match(cacheKey);
      if (cached) return cached;
    } catch {
      // ignore cache errors in non-CF environments
    }
  }

  const etag = `"media-${id}"`;
  if (req.headers.get("if-none-match") === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": "public, max-age=31536000, immutable",
        "CDN-Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  const media = await prisma.media
    .findUnique({ where: { id }, select: { data: true, mimeType: true, name: true } })
    .catch(() => null);

  if (!media) {
    return NextResponse.json({ error: "فایل یافت نشد" }, { status: 404 });
  }

  const body = new Uint8Array(media.data);

  const response = new NextResponse(body, {
    headers: {
      "Content-Type": media.mimeType,
      "Content-Length": String(body.byteLength),
      ETag: etag,
      "Cache-Control": "public, max-age=31536000, immutable",
      "CDN-Cache-Control": "public, max-age=31536000, immutable",
      "Cloudflare-CDN-Cache-Control": "public, max-age=31536000, immutable",
      "Content-Disposition": `inline; filename="${media.name}"`,
      "X-Content-Type-Options": "nosniff",
      // جلوگیری از اجرای اسکریپت در فایل‌های SVG هنگام باز شدن مستقیم
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });

  if (cfCache) {
    try {
      await cfCache.put(cacheKey, response.clone());
    } catch {
      // ignore cache put errors
    }
  }

  return response;
}
