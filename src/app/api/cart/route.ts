import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { cartItemSchema } from "@/lib/validations";
import { clearCartItems, getOrCreateCart, readCart, reloadCart } from "@/lib/cart";

export const dynamic = "force-dynamic";

const DB_ERROR = { error: "در حال حاضر امکان ثبت سبد خرید نیست. لطفاً تماس بگیرید." };

export async function GET() {
  const cart = await readCart();
  return NextResponse.json(cart);
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const parsed = cartItemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "اطلاعات ارسالی معتبر نیست" }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id: parsed.data.productId },
      select: { id: true, type: true, price: true, stock: true, published: true, name: true },
    });

    if (!product || !product.published) {
      return NextResponse.json({ error: "محصول یافت نشد" }, { status: 404 });
    }
    if (product.type !== "SHOP" || !product.price || product.price <= 0) {
      return NextResponse.json(
        { error: "این محصول فقط با تماس تلفنی قابل سفارش است" },
        { status: 400 }
      );
    }
    if (product.stock <= 0) {
      return NextResponse.json({ error: "این کالا موجود نیست" }, { status: 400 });
    }

    const user = await getCurrentUser();
    const cart = await getOrCreateCart(user?.id);
    const existing = cart.items.find((i) => i.productId === product.id);
    const quantity = Math.min(
      product.stock,
      (existing?.quantity ?? 0) + parsed.data.quantity
    );

    await prisma.cartItem.upsert({
      where: { cartId_productId: { cartId: cart.id, productId: product.id } },
      create: { cartId: cart.id, productId: product.id, quantity },
      update: { quantity },
    });

    return NextResponse.json(await reloadCart(cart.id));
  } catch {
    return NextResponse.json(DB_ERROR, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { itemId?: string; quantity?: number };
    if (!body.itemId || typeof body.quantity !== "number") {
      return NextResponse.json({ error: "اطلاعات ارسالی معتبر نیست" }, { status: 400 });
    }

    const item = await prisma.cartItem.findUnique({
      where: { id: body.itemId },
      include: { product: { select: { stock: true } } },
    });
    if (!item) return NextResponse.json({ error: "ردیف سبد خرید یافت نشد" }, { status: 404 });

    const cart = await getOrCreateCart();
    if (item.cartId !== cart.id) {
      return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
    }

    if (body.quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: item.id } });
    } else {
      const quantity = Math.min(Math.max(1, Math.floor(body.quantity)), Math.max(1, item.product.stock));
      await prisma.cartItem.update({ where: { id: item.id }, data: { quantity } });
    }

    return NextResponse.json(await reloadCart(cart.id));
  } catch {
    return NextResponse.json(DB_ERROR, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { itemId?: string; clear?: boolean };
    const cart = await getOrCreateCart();

    if (body.clear) {
      await clearCartItems(cart.id);
      return NextResponse.json(await reloadCart(cart.id));
    }

    if (!body.itemId) {
      return NextResponse.json({ error: "شناسه ردیف ارسال نشده است" }, { status: 400 });
    }

    await prisma.cartItem.deleteMany({ where: { id: body.itemId, cartId: cart.id } });
    return NextResponse.json(await reloadCart(cart.id));
  } catch {
    return NextResponse.json(DB_ERROR, { status: 500 });
  }
}
