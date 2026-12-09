/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { buildWhere, delegate, fail, guard, run } from "@/lib/adminApi";

export const dynamic = "force-dynamic";

type Params = { resource: string };

/** لیست رکوردها با جست‌وجو، فیلتر و صفحه‌بندی */
export async function GET(req: Request, { params }: { params: Promise<Params> }) {
  const { resource: key } = await params;
  const g = await guard(key);
  if ("error" in g) return g.error;
  const { resource } = g;

  const url = new URL(req.url);
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1) || 1);
  const perPage = Math.min(100, Math.max(1, Number(url.searchParams.get("perPage") ?? 20) || 20));
  const where = buildWhere(resource, url.searchParams);
  const model = delegate(resource.model);

  const result = await run(async () => {
    const [items, total] = await Promise.all([
      model.findMany({
        where,
        orderBy: resource.orderBy,
        ...(resource.select ? { select: resource.select } : resource.include ? { include: resource.include } : {}),
        skip: (page - 1) * perPage,
        take: perPage,
      }),
      model.count({ where }),
    ]);
    return { items, total, page, pages: Math.max(1, Math.ceil(total / perPage)) };
  });

  if ("error" in result) return result.error;
  return NextResponse.json(result.data);
}

/** ایجاد رکورد جدید */
export async function POST(req: Request, { params }: { params: Promise<Params> }) {
  const { resource: key } = await params;
  const g = await guard(key);
  if ("error" in g) return g.error;
  const { resource, user } = g;

  if (resource.canCreate === false) return fail("ایجاد رکورد در این بخش امکان ندارد", 405);

  const body = await req.json().catch(() => ({}));
  const parsed = resource.schema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return fail(issue?.message ?? "اطلاعات فرم کامل نیست", 400, String(issue?.path?.[0] ?? ""));
  }
  const data: any = parsed.data;

  // فقط مدیر ارشد می‌تواند مدیر بسازد
  if (key === "users" && data.role !== "USER" && user.role !== "SUPER_ADMIN") {
    return fail("تعیین نقش مدیر فقط توسط مدیر ارشد امکان‌پذیر است", 403, "role");
  }

  const result = await run(async () => {
    if (resource.create) return resource.create(data);
    const mapped = resource.toData ? await resource.toData(data) : data;
    return delegate(resource.model).create({
      data: mapped,
      ...(resource.include ? { include: resource.include } : {}),
    });
  });

  if ("error" in result) return result.error;
  return NextResponse.json({ ok: true, item: result.data }, { status: 201 });
}
