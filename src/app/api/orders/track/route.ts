import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizePhone, toEn } from "@/lib/utils";

export const dynamic = "force-dynamic";

/** رهگیری سفارش با شماره سفارش + شماره همراه (بدون نیاز به ورود) */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { number?: string; phone?: string };
  const number = toEn(String(body.number ?? "")).trim().toUpperCase();
  const phone = normalizePhone(String(body.phone ?? ""));

  if (!number || !phone) {
    return NextResponse.json(
      { error: "شماره سفارش و شماره همراه را وارد کنید" },
      { status: 400 }
    );
  }

  try {
    const order = await prisma.order.findFirst({
      where: { number, phone },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json(
        { error: "سفارشی با این مشخصات پیدا نشد" },
        { status: 404 }
      );
    }

    return NextResponse.json({ order });
  } catch {
    return NextResponse.json(
      { error: "امکان رهگیری سفارش فراهم نیست. با ۰۲۱۸۸۲۱۲۳۰۳ تماس بگیرید." },
      { status: 500 }
    );
  }
}
