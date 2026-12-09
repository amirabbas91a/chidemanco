import "server-only";

import { prisma } from "@/lib/prisma";

export type CategoryOption = { id: string; name: string; parentName?: string | null };

/** گزینه‌های دسته‌بندی برای فرم‌های پنل (با نام والد) */
export async function getCategoryOptions(): Promise<CategoryOption[]> {
  try {
    const rows = await prisma.category.findMany({
      orderBy: [{ order: "asc" }, { name: "asc" }],
      select: { id: true, name: true, parent: { select: { name: true } } },
    });
    return rows.map((r) => ({ id: r.id, name: r.name, parentName: r.parent?.name ?? null }));
  } catch {
    return [];
  }
}

export type AdminStats = {
  products: number;
  shopProducts: number;
  catalogProducts: number;
  categories: number;
  orders: number;
  pendingOrders: number;
  revenue: number;
  messages: number;
  unreadMessages: number;
  users: number;
  posts: number;
  projects: number;
  ready: boolean;
};

const EMPTY: AdminStats = {
  products: 0,
  shopProducts: 0,
  catalogProducts: 0,
  categories: 0,
  orders: 0,
  pendingOrders: 0,
  revenue: 0,
  messages: 0,
  unreadMessages: 0,
  users: 0,
  posts: 0,
  projects: 0,
  ready: false,
};

/** آمار کلی داشبورد؛ در نبود پایگاه داده مقادیر صفر برمی‌گرداند */
export async function getAdminStats(): Promise<AdminStats> {
  try {
    const [
      products,
      shopProducts,
      categories,
      orders,
      pendingOrders,
      paidSum,
      messages,
      unreadMessages,
      users,
      posts,
      projects,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { type: "SHOP" } }),
      prisma.category.count(),
      prisma.order.count(),
      prisma.order.count({ where: { status: "PENDING" } }),
      prisma.order.aggregate({ _sum: { total: true }, where: { paidAt: { not: null } } }),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { read: false } }),
      prisma.user.count(),
      prisma.post.count(),
      prisma.project.count(),
    ]);

    return {
      products,
      shopProducts,
      catalogProducts: products - shopProducts,
      categories,
      orders,
      pendingOrders,
      revenue: paidSum._sum.total ?? 0,
      messages,
      unreadMessages,
      users,
      posts,
      projects,
      ready: true,
    };
  } catch {
    return EMPTY;
  }
}

export type RecentOrder = {
  id: string;
  number: string;
  fullName: string;
  total: number;
  status: string;
  createdAt: Date;
};

export type RecentMessage = {
  id: string;
  name: string;
  subject: string | null;
  read: boolean;
  createdAt: Date;
};

/** آخرین سفارش‌ها و پیام‌ها برای داشبورد */
export async function getAdminRecent(): Promise<{
  orders: RecentOrder[];
  messages: RecentMessage[];
}> {
  const orders = await prisma.order
    .findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, number: true, fullName: true, total: true, status: true, createdAt: true },
    })
    .catch(() => [] as RecentOrder[]);

  const messages = await prisma.contactMessage
    .findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, subject: true, read: true, createdAt: true },
    })
    .catch(() => [] as RecentMessage[]);

  return { orders, messages };
}
