import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { comparePassword, getCurrentUser, hashPassword } from "@/lib/auth";
import { passwordChangeSchema, profileSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export async function PATCH(req: Request) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "ابتدا وارد حساب شوید" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first?.message ?? "اطلاعات معتبر نیست", field: first?.path?.[0] },
      { status: 400 }
    );
  }

  const email = parsed.data.email?.trim() ? parsed.data.email.trim().toLowerCase() : null;
  const phone = parsed.data.phone?.trim() ? parsed.data.phone.trim() : null;

  if (!email && !phone) {
    return NextResponse.json(
      { error: "ایمیل یا شماره همراه الزامی است", field: "email" },
      { status: 400 }
    );
  }

  try {
    const duplicate = await prisma.user.findFirst({
      where: {
        id: { not: user.id },
        OR: [...(email ? [{ email }] : []), ...(phone ? [{ phone }] : [])],
      },
      select: { email: true },
    });
    if (duplicate) {
      const sameEmail = email && duplicate.email === email;
      return NextResponse.json(
        {
          error: sameEmail ? "این ایمیل برای کاربر دیگری ثبت شده است" : "این شماره همراه قبلاً ثبت شده است",
          field: sameEmail ? "email" : "phone",
        },
        { status: 409 }
      );
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        email,
        phone,
      },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "ذخیره اطلاعات انجام نشد" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const current = await getCurrentUser().catch(() => null);
  if (!current) return NextResponse.json({ error: "ابتدا وارد حساب شوید" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const parsed = passwordChangeSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first?.message ?? "اطلاعات معتبر نیست", field: first?.path?.[0] },
      { status: 400 }
    );
  }

  try {
    const row = await prisma.user.findUnique({
      where: { id: current.id },
      select: { password: true },
    });
    if (!row) return NextResponse.json({ error: "کاربر یافت نشد" }, { status: 404 });

    const ok = await comparePassword(parsed.data.currentPassword, row.password);
    if (!ok) {
      return NextResponse.json(
        { error: "رمز عبور فعلی صحیح نیست", field: "currentPassword" },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: current.id },
      data: { password: await hashPassword(parsed.data.password) },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تغییر رمز عبور انجام نشد" }, { status: 500 });
  }
}
