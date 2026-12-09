import "server-only";

import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { prisma } from "./prisma";
import { CART_COOKIE, cookieOptions } from "./jwt";

export type CartLine = {
  id: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string | null;
  stock: number;
};

export type CartPayload = {
  items: CartLine[];
  count: number;
  subtotal: number;
  token: string | null;
};

const EMPTY: CartPayload = { items: [], count: 0, subtotal: 0, token: null };

const CART_INCLUDE = {
  items: {
    orderBy: { id: "asc" as const },
    include: {
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          price: true,
          stock: true,
          published: true,
          type: true,
          images: { orderBy: { order: "asc" as const }, take: 1, select: { url: true } },
        },
      },
    },
  },
};

type CartWithItems = {
  id: string;
  token: string;
  userId: string | null;
  items: {
    id: string;
    productId: string;
    quantity: number;
    product: {
      id: string;
      name: string;
      slug: string;
      price: number | null;
      stock: number;
      published: boolean;
      type: string;
      images: { url: string }[];
    };
  }[];
};

/** فقط کالاهای فروشگاهی دارای قیمت در سبد خرید معتبر هستند */
export function serializeCart(cart: CartWithItems | null): CartPayload {
  if (!cart) return EMPTY;
  const items: CartLine[] = cart.items
    .filter(
      (i) =>
        i.product &&
        i.product.published &&
        i.product.type === "SHOP" &&
        typeof i.product.price === "number" &&
        i.product.price > 0
    )
    .map((i) => ({
      id: i.id,
      productId: i.productId,
      name: i.product.name,
      slug: i.product.slug,
      price: i.product.price as number,
      quantity: i.quantity,
      image: i.product.images[0]?.url ?? null,
      stock: i.product.stock,
    }));

  return {
    items,
    count: items.reduce((s, i) => s + i.quantity, 0),
    subtotal: items.reduce((s, i) => s + i.price * i.quantity, 0),
    token: cart.token,
  };
}

/** خواندن سبد خرید موجود (بدون ساخت رکورد جدید) */
export async function readCart(): Promise<CartPayload> {
  try {
    const store = await cookies();
    const token = store.get(CART_COOKIE)?.value;
    if (!token) return EMPTY;
    const cart = await prisma.cart.findUnique({ where: { token }, include: CART_INCLUDE });
    return serializeCart(cart as CartWithItems | null);
  } catch {
    return EMPTY;
  }
}

/** خواندن یا ساخت سبد خرید برای بازدیدکننده جاری */
export async function getOrCreateCart(userId?: string | null): Promise<CartWithItems> {
  const store = await cookies();
  let token = store.get(CART_COOKIE)?.value;

  if (token) {
    const found = await prisma.cart.findUnique({ where: { token }, include: CART_INCLUDE });
    if (found) {
      if (userId && found.userId !== userId) {
        await prisma.cart.update({ where: { id: found.id }, data: { userId } }).catch(() => null);
      }
      return found as CartWithItems;
    }
  }

  token = randomUUID();
  const created = await prisma.cart.create({
    data: { token, userId: userId ?? null },
    include: CART_INCLUDE,
  });
  store.set(CART_COOKIE, token, { ...cookieOptions, maxAge: 60 * 60 * 24 * 60 });
  return created as CartWithItems;
}

export async function reloadCart(cartId: string): Promise<CartPayload> {
  const cart = await prisma.cart.findUnique({ where: { id: cartId }, include: CART_INCLUDE });
  return serializeCart(cart as CartWithItems | null);
}

export async function clearCartItems(cartId: string) {
  await prisma.cartItem.deleteMany({ where: { cartId } });
}
