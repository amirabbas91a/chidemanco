import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

/** سقف حجم در حالت ذخیره در پایگاه داده (محدودیت بدنه درخواست در Vercel) */
const MAX_DB_SIZE = 4 * 1024 * 1024; // ۴ مگابایت
/** سقف حجم در حالت Vercel Blob */
const MAX_BLOB_SIZE = 8 * 1024 * 1024; // ۸ مگابایت

const ALLOWED = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
];

export async function POST(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "فایلی ارسال نشده است" }, { status: 400 });
  }
  if (!ALLOWED.includes(file.type)) {
    return NextResponse.json(
      { error: "فقط تصویر (jpg/png/webp/avif/gif/svg) یا PDF مجاز است" },
      { status: 400 }
    );
  }

  const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  const limit = useBlob ? MAX_BLOB_SIZE : MAX_DB_SIZE;
  if (file.size > limit) {
    const mb = Math.round(limit / (1024 * 1024));
    return NextResponse.json(
      { error: `حجم فایل بیشتر از ${mb} مگابایت است` },
      { status: 400 }
    );
  }

  const safeName =
    file.name.replace(/[^\w.-]+/g, "-").toLowerCase().slice(-80) || "file";

  // ۱) در صورت وجود توکن، آپلود روی Vercel Blob (CDN)
  if (useBlob) {
    try {
      const blob = await put(`chideman/${Date.now()}-${safeName}`, file, {
        access: "public",
        token: process.env.BLOB_READ_WRITE_TOKEN,
        addRandomSuffix: true,
      });
      return NextResponse.json({ ok: true, url: blob.url, storage: "blob" });
    } catch {
      return NextResponse.json({ error: "آپلود روی سرویس Blob انجام نشد" }, { status: 500 });
    }
  }

  // ۲) در غیر این صورت، ذخیره در پایگاه داده و سرو از /api/media/<id>
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const media = await prisma.media.create({
      data: {
        name: safeName,
        mimeType: file.type,
        size: bytes.byteLength,
        data: bytes,
      },
      select: { id: true },
    });
    return NextResponse.json({
      ok: true,
      url: `/api/media/${media.id}`,
      storage: "database",
    });
  } catch {
    return NextResponse.json(
      { error: "ذخیره فایل در پایگاه داده انجام نشد" },
      { status: 500 }
    );
  }
}
