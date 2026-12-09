/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { delegate, fail, guard, run } from "@/lib/adminApi";

export const dynamic = "force-dynamic";

type Params = { resource: string; id: string };

/** یک رکورد */
export async function GET(_req: Request, { params }: { params: Promise<Params> }) {
  const { resource: key, id } = await params;
  const g = await guard(key);
  if ("error" in g) return g.error;
  const { resource } = g;

  const result = await run(() =>
    delegate(resource.model).findUnique({
      where: { id },
      ...(resource.select ? { select: resource.select } : resource.include ? { include: resource.include } : {}),
    })
  );
  if ("error" in result) return result.error;
  if (!result.data) return fail("رکورد یافت نشد", 404);
  return NextResponse.json({ item: result.data });
}

/** ویرایش رکورد */
export async function PATCH(req: Request, { params }: { params: Promise<Params> }) {
  const { resource: key, id } = await params;
  const g = await guard(key);
  if ("error" in g) return g.error;
  const { resource, user } = g;

  const body = await req.json().catch(() => ({}));
  const schema = resource.updateSchema ?? resource.schema;
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return fail(issue?.message ?? "اطلاعات فرم کامل نیست", 400, String(issue?.path?.[0] ?? ""));
  }
  const data: any = parsed.data;

  if (key === "users") {
    const target = await delegate("user")
      .findUnique({ where: { id }, select: { role: true } })
      .catch(() => null);
    if (!target) return fail("کاربر یافت نشد", 404);

    const targetIsAdmin = target.role === "ADMIN" || target.role === "SUPER_ADMIN";
    if (user.role !== "SUPER_ADMIN") {
      if (targetIsAdmin) return fail("ویرایش حساب مدیران فقط توسط مدیر ارشد امکان‌پذیر است", 403);
      if (data.role !== "USER") {
        return fail("تعیین نقش مدیر فقط توسط مدیر ارشد امکان‌پذیر است", 403, "role");
      }
    }
    if (id === user.id && (data.blocked || data.role !== user.role)) {
      return fail("نقش یا وضعیت حساب خودتان را نمی‌توانید تغییر دهید", 400, "role");
    }
  }

  const result = await run(async () => {
    if (resource.update) return resource.update(id, data);
    const mapped = resource.toData ? await resource.toData(data, id) : data;
    return delegate(resource.model).update({
      where: { id },
      data: mapped,
      ...(resource.include ? { include: resource.include } : {}),
    });
  });

  if ("error" in result) return result.error;
  return NextResponse.json({ ok: true, item: result.data });
}

/** حذف رکورد */
export async function DELETE(_req: Request, { params }: { params: Promise<Params> }) {
  const { resource: key, id } = await params;
  const g = await guard(key);
  if ("error" in g) return g.error;
  const { resource, user } = g;

  if (resource.canDelete === false) return fail("حذف در این بخش امکان ندارد", 405);
  if (key === "users") {
    if (id === user.id) return fail("حساب خودتان را نمی‌توانید حذف کنید", 400);
    if (user.role !== "SUPER_ADMIN") return fail("حذف کاربر فقط توسط مدیر ارشد امکان‌پذیر است", 403);
  }

  const result = await run(() => delegate(resource.model).delete({ where: { id } }));
  if ("error" in result) return result.error;
  return NextResponse.json({ ok: true });
}
