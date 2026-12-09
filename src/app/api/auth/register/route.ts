import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, hashPassword } from "@/lib/auth";
import { registerSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      const first = parsed.error.issues[0];
      return NextResponse.json(
        { error: first?.message ?? "اطلاعات وارد شده معتبر نیست", field: first?.path?.[0] },
        { status: 400 }
      );
    }

    const { firstName, lastName, password } = parsed.data;
    const email = parsed.data.email?.trim() ? parsed.data.email.trim().toLowerCase() : null;
    const phone = parsed.data.phone?.trim() ? parsed.data.phone.trim() : null;

    const duplicate = await prisma.user.findFirst({
      where: {
        OR: [...(email ? [{ email }] : []), ...(phone ? [{ phone }] : [])],
      },
      select: { id: true, email: true, phone: true },
    });

    if (duplicate) {
      const sameEmail = email && duplicate.email === email;
      return NextResponse.json(
        {
          error: sameEmail
            ? "این ایمیل قبلاً ثبت شده است"
            : "این شماره همراه قبلاً ثبت شده است",
          field: sameEmail ? "email" : "phone",
        },
        { status: 409 }
      );
    }

    // اولین کاربر سایت به صورت خودکار مدیر ارشد می‌شود
    const usersCount = await prisma.user.count();

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        password: await hashPassword(password),
        role: usersCount === 0 ? "SUPER_ADMIN" : "USER",
        lastLogin: new Date(),
      },
      select: { id: true, firstName: true, lastName: true, role: true },
    });

    await createSession(user.id, user.role, `${user.firstName} ${user.lastName}`, {
      userAgent: req.headers.get("user-agent"),
      ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
    });

    return NextResponse.json({
      ok: true,
      user: { id: user.id, fullName: `${user.firstName} ${user.lastName}`, role: user.role },
    });
  } catch (err) {
    const message =
      err instanceof Error && err.message.includes("AUTH_SECRET")
        ? "پیکربندی سرور کامل نیست (AUTH_SECRET)"
        : "ثبت‌نام انجام نشد. اتصال پایگاه داده را بررسی کنید.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
