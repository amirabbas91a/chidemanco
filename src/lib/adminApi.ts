/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { getCurrentUser, isAdminRole, type CurrentUser } from "@/lib/auth";
import { delegate, getResource, type Resource } from "@/lib/adminResources";
import { prisma } from "@/lib/prisma";

/** خطای استاندارد JSON */
export function fail(message: string, status = 400, field?: string) {
  return NextResponse.json({ error: message, field }, { status });
}

export type Guarded = { user: CurrentUser; resource: Resource } | { error: NextResponse };

/** بررسی دسترسی مدیر + یافتن رجیستری منبع */
export async function guard(resourceKey: string): Promise<Guarded> {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return { error: fail("ابتدا وارد حساب مدیریت شوید", 401) };
  if (!isAdminRole(user.role)) return { error: fail("دسترسی مدیریت ندارید", 403) };

  const resource = getResource(resourceKey);
  if (!resource) return { error: fail("این بخش یافت نشد", 404) };
  if (resource.superOnly && user.role !== "SUPER_ADMIN") {
    return { error: fail("فقط مدیر ارشد به این بخش دسترسی دارد", 403) };
  }
  return { user, resource };
}

/** ساخت شرط جست‌وجو و فیلترها از query string */
export function buildWhere(resource: Resource, params: URLSearchParams) {
  const where: any = {};
  const q = params.get("q")?.trim();

  if (q && resource.search?.length) {
    where.OR = resource.search.map((f) => ({
      [f]: { contains: q, mode: "insensitive" },
    }));
  }

  const eq: Record<string, string | boolean> = {};
  const type = params.get("type");
  if (type === "CATALOG" || type === "SHOP") eq.type = type;
  const status = params.get("status");
  if (status) eq.status = status;
  const section = params.get("section");
  if (section) eq.section = section;
  const group = params.get("group");
  if (group) eq.group = group;
  const published = params.get("published");
  if (published === "true" || published === "false") eq.published = published === "true";
  const archived = params.get("archived");
  if (archived === "true" || archived === "false") eq.archived = archived === "true";
  const categoryId = params.get("categoryId");
  if (categoryId) eq.categoryId = categoryId;
  const role = params.get("role");
  if (role) eq.role = role;

  Object.assign(where, eq);
  return where;
}

/** خطاهای Prisma را به پیام فارسی تبدیل می‌کند */
export function prismaError(e: unknown) {
  const err = e as { code?: string; meta?: { target?: string[] | string } };
  if (err?.code === "P2002") {
    const target = Array.isArray(err.meta?.target) ? err.meta?.target?.join(", ") : err.meta?.target;
    const map: Record<string, string> = {
      slug: "این نامک قبلاً استفاده شده است",
      email: "این ایمیل قبلاً ثبت شده است",
      phone: "این شماره موبایل قبلاً ثبت شده است",
      key: "این کلید قبلاً ثبت شده است",
    };
    const field = String(target ?? "").split(",")[0]?.trim();
    return fail(map[field] ?? "مقدار تکراری است", 409, field);
  }
  if (err?.code === "P2025") return fail("رکورد مورد نظر یافت نشد", 404);
  if (err?.code === "P2003") return fail("ابتدا وابستگی‌های این رکورد را حذف کنید", 409);
  return fail("عملیات انجام نشد. اتصال پایگاه داده را بررسی کنید", 500);
}

/** اجرای امن یک عملیات Prisma */
export async function run<T>(fn: () => Promise<T>) {
  try {
    return { data: await fn() };
  } catch (e) {
    return { error: prismaError(e) };
  }
}

export { delegate, prisma };
