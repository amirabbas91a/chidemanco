import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { comparePassword, createSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";
import { IR_MOBILE_REGEX, normalizePhone } from "@/lib/utils";

export const dynamic = "force-dynamic";

const GENERIC = "نام کاربری یا رمز عبور اشتباه است";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "اطلاعات ورود کامل نیست" },
        { status: 400 }
      );
    }

    const raw = parsed.data.identifier.trim();
    const phone = normalizePhone(raw);
    const isPhone = IR_MOBILE_REGEX.test(phone);

    const user = await prisma.user.findFirst({
      where: isPhone ? { phone } : { email: raw.toLowerCase() },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        password: true,
        role: true,
        blocked: true,
      },
    });

    if (!user) return NextResponse.json({ error: GENERIC }, { status: 401 });

    const ok = await comparePassword(parsed.data.password, user.password);
    if (!ok) return NextResponse.json({ error: GENERIC }, { status: 401 });

    if (user.blocked) {
      return NextResponse.json(
        { error: "حساب کاربری شما مسدود شده است. با پشتیبانی تماس بگیرید." },
        { status: 403 }
      );
    }

    await prisma.user.update({ where: { id: user.id }, data: { lastLogin: new Date() } });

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
        : "ورود انجام نشد. اتصال پایگاه داده را بررسی کنید.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
