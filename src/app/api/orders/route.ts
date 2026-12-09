import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { checkoutSchema } from "@/lib/validations";
import { getOrCreateCart, serializeCart } from "@/lib/cart";
import { orderNumber } from "@/lib/utils";
import { SHIPPING_FLAT } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = checkoutSchema.safeParse(body);

  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first?.message ?? "اطلاعات سفارش کامل نیست", field: first?.path?.[0] },
      { status: 400 }
    );
  }

  try {
    const user = await getCurrentUser();
    const cart = await getOrCreateCart(user?.id);
    const payload = serializeCart(cart);

    if (payload.items.length === 0) {
      return NextResponse.json({ error: "سبد خرید شما خالی است" }, { status: 400 });
    }

    // بازبینی موجودی در لحظه ثبت سفارش
    for (const line of payload.items) {
      if (line.stock < line.quantity) {
        return NextResponse.json(
          { error: `موجودی «${line.name}» کافی نیست. تعداد را اصلاح کنید.` },
          { status: 409 }
        );
      }
    }

    const subtotal = payload.subtotal;
    const shipping = SHIPPING_FLAT;
    const d = parsed.data;

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          number: orderNumber(),
          userId: user?.id ?? null,
          fullName: d.fullName,
          phone: d.phone,
          email: d.email || null,
          province: d.province,
          city: d.city,
          postalCode: d.postalCode || null,
          address: d.address,
          note: d.note || null,
          subtotal,
          shipping,
          total: subtotal + shipping,
          payment: d.payment,
          status: "PENDING",
          items: {
            create: payload.items.map((i) => ({
              productId: i.productId,
              name: i.name,
              price: i.price,
              quantity: i.quantity,
              image: i.image,
            })),
          },
        },
        select: { id: true, number: true, total: true },
      });

      for (const line of payload.items) {
        await tx.product.update({
          where: { id: line.productId },
          data: { stock: { decrement: line.quantity } },
        });
      }

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      return created;
    });

    return NextResponse.json({ ok: true, order });
  } catch {
    return NextResponse.json(
      { error: "ثبت سفارش انجام نشد. لطفاً با ۰۲۱۸۸۲۱۲۳۰۳ تماس بگیرید." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "ابتدا وارد حساب شوید" }, { status: 401 });

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { items: true },
    });
    return NextResponse.json({ orders });
  } catch {
    return NextResponse.json({ orders: [] });
  }
}
