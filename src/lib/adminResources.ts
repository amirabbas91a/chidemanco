/* eslint-disable @typescript-eslint/no-explicit-any */
import "server-only";

import type { ZodTypeAny } from "zod";
import { prisma } from "./prisma";
import { hashPassword } from "./auth";
import { slugify } from "./utils";
import {
  adminBannerSchema,
  adminCatalogSchema,
  adminCategorySchema,
  adminContentSchema,
  adminMessageSchema,
  adminOrderSchema,
  adminPostSchema,
  adminProductSchema,
  adminProjectSchema,
  adminServiceSchema,
  adminUserCreateSchema,
  adminUserUpdateSchema,
  adminVideoSchema,
} from "./adminSchemas";

export type ResourceKey =
  | "products"
  | "categories"
  | "projects"
  | "posts"
  | "catalogs"
  | "videos"
  | "services"
  | "banners"
  | "contents"
  | "orders"
  | "messages"
  | "users";

export type Resource = {
  model: string;
  label: string;
  schema: ZodTypeAny;
  updateSchema?: ZodTypeAny;
  include?: any;
  select?: any;
  orderBy?: any;
  search?: string[];
  superOnly?: boolean;
  canCreate?: boolean;
  canDelete?: boolean;
  /** نگاشت داده معتبر شده به ورودی Prisma */
  toData?: (data: any, id?: string) => Promise<any>;
  /** ساخت سفارشی (روابط تودرتو) */
  create?: (data: any) => Promise<any>;
  /** ویرایش سفارشی */
  update?: (id: string, data: any) => Promise<any>;
};

export function delegate(model: string) {
  const client = prisma as unknown as Record<string, any>;
  return client[model];
}

/** slug یکتا و سازگار با فارسی */
export async function uniqueSlug(
  model: string,
  base: string,
  excludeId?: string
): Promise<string> {
  const root = slugify(base) || `item-${Date.now().toString(36)}`;
  let candidate = root;
  for (let i = 2; i < 60; i++) {
    const found = await delegate(model)
      .findFirst({ where: { slug: candidate }, select: { id: true } })
      .catch(() => null);
    if (!found || found.id === excludeId) return candidate;
    candidate = `${root}-${i}`;
  }
  return `${root}-${Date.now().toString(36)}`;
}

// ------------------------------- محصولات ---------------------------------

async function productBase(d: any, id?: string) {
  const isCatalog = d.type === "CATALOG";
  const price = isCatalog ? null : d.price;
  return {
    name: d.name,
    slug: await uniqueSlug("product", d.slug || d.name, id),
    code: d.code,
    type: d.type,
    shortDesc: d.shortDesc,
    description: d.description,
    price,
    oldPrice: isCatalog ? null : d.oldPrice,
    stock: isCatalog ? 0 : d.stock,
    unit: d.unit,
    // قاعده اصلی: محصولات کاتالوگ همیشه «تماس بگیرید» هستند
    callForPrice: isCatalog || !price ? true : Boolean(d.callForPrice),
    colors: d.colors,
    tags: d.tags,
    featured: d.featured,
    published: d.published,
    order: d.order,
    warranty: d.warranty,
    dimensions: d.dimensions,
    material: d.material,
    seoTitle: d.seoTitle,
    seoDescription: d.seoDescription,
    categoryId: d.categoryId || null,
  };
}

const PRODUCT_INCLUDE = {
  images: { orderBy: { order: "asc" as const } },
  specs: { orderBy: { order: "asc" as const } },
  category: { select: { id: true, name: true, slug: true } },
};

// ------------------------------- کاربران ---------------------------------

async function userBase(d: any) {
  return {
    firstName: d.firstName,
    lastName: d.lastName,
    email: d.email,
    phone: d.phone,
    role: d.role,
    blocked: d.blocked,
  };
}

export const USER_SELECT = {
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  role: true,
  blocked: true,
  avatar: true,
  lastLogin: true,
  createdAt: true,
  _count: { select: { orders: true } },
} as const;

// ------------------------------- رجیستری ---------------------------------

export const RESOURCES: Record<ResourceKey, Resource> = {
  products: {
    model: "product",
    label: "محصول",
    schema: adminProductSchema,
    include: PRODUCT_INCLUDE,
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    search: ["name", "code", "slug"],
    create: async (d) => {
      const data = await productBase(d);
      return prisma.product.create({
        data: {
          ...data,
          images: { create: d.images.map((i: any, idx: number) => ({ ...i, order: i.order || idx })) },
          specs: { create: d.specs.map((s: any, idx: number) => ({ ...s, order: s.order || idx })) },
        },
        include: PRODUCT_INCLUDE,
      });
    },
    update: async (id, d) => {
      const data = await productBase(d, id);
      return prisma.$transaction(async (tx) => {
        await tx.productImage.deleteMany({ where: { productId: id } });
        await tx.productSpec.deleteMany({ where: { productId: id } });
        return tx.product.update({
          where: { id },
          data: {
            ...data,
            images: { create: d.images.map((i: any, idx: number) => ({ ...i, order: i.order || idx })) },
            specs: { create: d.specs.map((s: any, idx: number) => ({ ...s, order: s.order || idx })) },
          },
          include: PRODUCT_INCLUDE,
        });
      });
    },
  },

  categories: {
    model: "category",
    label: "دسته‌بندی",
    schema: adminCategorySchema,
    include: {
      parent: { select: { id: true, name: true } },
      _count: { select: { products: true, children: true } },
    },
    orderBy: [{ order: "asc" }, { name: "asc" }],
    search: ["name", "slug"],
    toData: async (d, id) => ({
      name: d.name,
      slug: await uniqueSlug("category", d.slug || d.name, id),
      description: d.description,
      image: d.image,
      icon: d.icon,
      section: d.section,
      order: d.order,
      published: d.published,
      parentId: d.parentId && d.parentId !== id ? d.parentId : null,
      seoTitle: d.seoTitle,
      seoDescription: d.seoDescription,
    }),
  },

  projects: {
    model: "project",
    label: "پروژه",
    schema: adminProjectSchema,
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    search: ["title", "client", "location"],
    toData: async (d, id) => ({
      ...d,
      slug: await uniqueSlug("project", d.slug || d.title, id),
    }),
  },

  posts: {
    model: "post",
    label: "مقاله",
    schema: adminPostSchema,
    include: { author: { select: { firstName: true, lastName: true } } },
    orderBy: [{ publishedAt: "desc" }],
    search: ["title", "category"],
    toData: async (d, id) => {
      const { publishedAt, ...rest } = d;
      const when = publishedAt ? new Date(publishedAt) : null;
      return {
        ...rest,
        slug: await uniqueSlug("post", d.slug || d.title, id),
        ...(when && !Number.isNaN(when.getTime()) ? { publishedAt: when } : {}),
      };
    },
  },

  catalogs: {
    model: "catalog",
    label: "کاتالوگ",
    schema: adminCatalogSchema,
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    search: ["title"],
  },

  videos: {
    model: "video",
    label: "ویدیو",
    schema: adminVideoSchema,
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    search: ["title"],
  },

  services: {
    model: "service",
    label: "خدمت",
    schema: adminServiceSchema,
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    search: ["title"],
    toData: async (d, id) => ({
      ...d,
      slug: await uniqueSlug("service", d.slug || d.title, id),
    }),
  },

  banners: {
    model: "banner",
    label: "بنر",
    schema: adminBannerSchema,
    orderBy: [{ position: "asc" }, { order: "asc" }],
    search: ["title", "position"],
  },

  contents: {
    model: "content",
    label: "متن سایت",
    schema: adminContentSchema,
    orderBy: [{ group: "asc" }, { order: "asc" }],
    search: ["key", "label", "group"],
  },

  orders: {
    model: "order",
    label: "سفارش",
    schema: adminOrderSchema,
    include: { items: true, user: { select: { firstName: true, lastName: true } } },
    orderBy: [{ createdAt: "desc" }],
    search: ["number", "fullName", "phone"],
    canCreate: false,
    toData: async (d) => {
      const { paid, ...rest } = d;
      const data: any = {};
      Object.entries(rest).forEach(([k, v]) => {
        if (v !== undefined) data[k] = v;
      });
      if (paid === true) data.paidAt = new Date();
      if (paid === false) data.paidAt = null;
      return data;
    },
  },

  messages: {
    model: "contactMessage",
    label: "پیام",
    schema: adminMessageSchema,
    orderBy: [{ createdAt: "desc" }],
    search: ["name", "phone", "subject"],
    canCreate: false,
    toData: async (d) => {
      const data: any = {};
      if (d.read !== undefined) data.read = d.read;
      if (d.archived !== undefined) data.archived = d.archived;
      return data;
    },
  },

  users: {
    model: "user",
    label: "کاربر",
    schema: adminUserCreateSchema,
    updateSchema: adminUserUpdateSchema,
    orderBy: [{ createdAt: "desc" }],
    search: ["firstName", "lastName", "email", "phone"],
    select: USER_SELECT,
    create: async (d) => {
      const base = await userBase(d);
      return prisma.user.create({
        data: { ...base, password: await hashPassword(d.password) },
        select: USER_SELECT,
      });
    },
    update: async (id, d) => {
      const base = await userBase(d);
      return prisma.user.update({
        where: { id },
        data: { ...base, ...(d.password ? { password: await hashPassword(d.password) } : {}) },
        select: USER_SELECT,
      });
    },
  },
};

export function getResource(key: string): Resource | null {
  return (RESOURCES as Record<string, Resource>)[key] ?? null;
}
