import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  CONTENT_DEFAULTS,
  CONTENT_ENTRIES,
  CONTENT_GROUP_OF,
  CONTENT_INDEX,
} from "@/lib/contentRegistry";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type Item = { key: string; value: string };

async function admin() {
  try {
    await requireAdmin();
    return null;
  } catch {
    return NextResponse.json({ error: "دسترسی مدیریت ندارید" }, { status: 403 });
  }
}

/** مقادیر فعلی همه متن‌ها (ذخیره‌شده یا پیش‌فرض) */
export async function GET() {
  const denied = await admin();
  if (denied) return denied;

  const rows = await prisma.content
    .findMany({ select: { key: true, value: true } })
    .catch(() => [] as Item[]);

  const stored = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const values: Record<string, string> = {};
  for (const key of Object.keys(CONTENT_DEFAULTS)) {
    values[key] = stored[key] !== undefined ? stored[key] : CONTENT_DEFAULTS[key];
  }

  return NextResponse.json({
    ok: true,
    values,
    // کلیدهایی که مدیر ذخیره کرده (برای نمایش نشان «ویرایش شده»)
    saved: Object.keys(stored).filter((k) => k in CONTENT_DEFAULTS),
  });
}

/** ذخیره گروهی متن‌ها — مقدار خالی هم ذخیره می‌شود تا متن از سایت حذف شود */
export async function PUT(req: Request) {
  const denied = await admin();
  if (denied) return denied;

  const body = (await req.json().catch(() => null)) as { items?: Item[] } | null;
  const items = (body?.items ?? []).filter(
    (i) => i && typeof i.key === "string" && i.key in CONTENT_INDEX
  );

  if (!items.length) {
    return NextResponse.json({ error: "متنی برای ذخیره ارسال نشد" }, { status: 400 });
  }

  try {
    await prisma.$transaction(
      items.map((i) => {
        const entry = CONTENT_INDEX[i.key];
        const value = typeof i.value === "string" ? i.value : "";
        return prisma.content.upsert({
          where: { key: i.key },
          update: { value, label: entry.label, group: CONTENT_GROUP_OF[i.key], type: entry.type ?? "text" },
          create: {
            key: i.key,
            value,
            label: entry.label,
            group: CONTENT_GROUP_OF[i.key],
            type: entry.type ?? "text",
          },
        });
      })
    );
  } catch {
    return NextResponse.json({ error: "ذخیره متن‌ها انجام نشد" }, { status: 500 });
  }

  refresh();
  return NextResponse.json({ ok: true, count: items.length });
}

/** پاک کردن کش صفحات پس از تغییر متن‌ها */
function refresh() {
  try {
    revalidatePath("/", "layout");
  } catch {
    /* در محیط توسعه لازم نیست */
  }
}

/**
 * ابزارهای گروهی:
 *  • mode=seed    → ثبت همه کلیدها با مقدار پیش‌فرض (فقط کلیدهای نبوده)
 *  • mode=flatten → خالی کردن همه متن‌ها (سایت کاملاً فلت می‌شود)
 *  • mode=reset   → بازگشت به متن‌های پیش‌فرض (حذف ردیف‌های ذخیره‌شده)
 * پارامتر group اختیاری است و عملیات را به یک گروه محدود می‌کند.
 */
export async function POST(req: Request) {
  const denied = await admin();
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("mode");
  const group = searchParams.get("group");

  const entries = group
    ? CONTENT_ENTRIES.filter((e) => CONTENT_GROUP_OF[e.key] === group)
    : CONTENT_ENTRIES;

  if (!entries.length) return NextResponse.json({ error: "گروهی یافت نشد" }, { status: 404 });

  try {
    if (mode === "reset") {
      const { count } = await prisma.content.deleteMany({
        where: { key: { in: entries.map((e) => e.key) } },
      });
      refresh();
      return NextResponse.json({ ok: true, mode, count });
    }

    if (mode === "flatten" || mode === "seed") {
      const flat = mode === "flatten";
      await prisma.$transaction(
        entries.map((e) =>
          prisma.content.upsert({
            where: { key: e.key },
            update: flat ? { value: "" } : {},
            create: {
              key: e.key,
              value: flat ? "" : e.default,
              label: e.label,
              group: CONTENT_GROUP_OF[e.key],
              type: e.type ?? "text",
            },
          })
        )
      );
      refresh();
      return NextResponse.json({ ok: true, mode, count: entries.length });
    }
  } catch {
    return NextResponse.json({ error: "عملیات انجام نشد" }, { status: 500 });
  }

  return NextResponse.json({ error: "عملیات نامعتبر است" }, { status: 400 });
}
