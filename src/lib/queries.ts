import "server-only";

import { prisma } from "./prisma";
import { PRODUCT_TAXONOMY, SHOP_TAXONOMY } from "./taxonomy";
import type { NavCategory, ProductCardData } from "./types";

/** تبدیل درخت ثابت به ساختار ناوبری (fallback بدون پایگاه داده) */
function fallbackNav(source: typeof PRODUCT_TAXONOMY): NavCategory[] {
  return source.map((c) => ({
    id: c.slug,
    name: c.name,
    slug: c.slug,
    image: c.image ?? null,
    description: c.description ?? null,
    children: c.children.map((ch) => ({ id: ch.slug, name: ch.name, slug: ch.slug })),
  }));
}

const navCache = new Map<string, { data: NavCategory[]; expiresAt: number }>();
const NAV_TTL_MS = 60_000;

export async function getNavCategories(section: "CATALOG" | "SHOP"): Promise<NavCategory[]> {
  const now = Date.now();
  const hit = navCache.get(section);
  if (hit && hit.expiresAt > now) return hit.data;

  try {
    const rows = await prisma.category.findMany({
      where: {
        parentId: null,
        published: true,
        section: { in: section === "CATALOG" ? ["CATALOG", "BOTH"] : ["SHOP", "BOTH"] },
      },
      orderBy: [{ order: "asc" }, { name: "asc" }],
      include: {
        children: {
          where: { published: true },
          orderBy: [{ order: "asc" }, { name: "asc" }],
          select: { id: true, name: true, slug: true },
        },
      },
    });
    if (rows.length === 0) throw new Error("EMPTY");
    const data = rows.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      image: c.image,
      description: c.description,
      children: c.children,
    }));
    navCache.set(section, { data, expiresAt: now + NAV_TTL_MS });
    return data;
  } catch {
    return hit?.data ?? fallbackNav(section === "CATALOG" ? PRODUCT_TAXONOMY : SHOP_TAXONOMY);
  }
}

const PRODUCT_CARD_SELECT = {
  id: true,
  name: true,
  slug: true,
  type: true,
  price: true,
  oldPrice: true,
  stock: true,
  callForPrice: true,
  shortDesc: true,
  featured: true,
  images: { orderBy: { order: "asc" as const }, take: 1, select: { url: true } },
  category: { select: { name: true, slug: true } },
};

type RawProduct = {
  id: string;
  name: string;
  slug: string;
  type: string;
  price: number | null;
  oldPrice: number | null;
  stock: number;
  callForPrice: boolean;
  shortDesc: string | null;
  featured: boolean;
  images: { url: string }[];
  category: { name: string; slug: string } | null;
};

export function toCard(p: RawProduct): ProductCardData {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    type: p.type === "SHOP" ? "SHOP" : "CATALOG",
    price: p.price,
    oldPrice: p.oldPrice,
    stock: p.stock,
    callForPrice: p.callForPrice,
    shortDesc: p.shortDesc,
    featured: p.featured,
    image: p.images[0]?.url ?? null,
    categoryName: p.category?.name ?? null,
    categorySlug: p.category?.slug ?? null,
  };
}

/** شناسه دسته + تمام زیرمجموعه‌ها */
export async function categoryWithDescendants(slug: string) {
  const cat = await prisma.category.findUnique({
    where: { slug },
    include: {
      children: { where: { published: true }, orderBy: { order: "asc" } },
      parent: { select: { name: true, slug: true } },
    },
  });
  if (!cat) return null;
  const ids = [cat.id, ...cat.children.map((c) => c.id)];
  return { cat, ids };
}

type ProductsResult = {
  items: ProductCardData[];
  total: number;
  pages: number;
  category: Awaited<ReturnType<typeof categoryWithDescendants>>;
};

const productsCache = new Map<string, { data: ProductsResult; expiresAt: number }>();
const PRODUCTS_TTL_MS = 45_000;

export async function getProducts(opts: {
  type: "CATALOG" | "SHOP";
  categorySlug?: string;
  q?: string;
  sort?: string;
  page?: number;
  perPage?: number;
  featuredOnly?: boolean;
}): Promise<ProductsResult> {
  const perPage = opts.perPage ?? 12;
  const page = Math.max(1, opts.page ?? 1);
  const cacheKey = !opts.q
    ? `${opts.type}:${opts.categorySlug ?? ""}:${opts.sort ?? ""}:${page}:${perPage}:${opts.featuredOnly ? 1 : 0}`
    : null;

  if (cacheKey) {
    const hit = productsCache.get(cacheKey);
    if (hit && hit.expiresAt > Date.now()) return hit.data;
  }

  try {
    let categoryData: Awaited<ReturnType<typeof categoryWithDescendants>> = null;
    if (opts.categorySlug) {
      categoryData = await categoryWithDescendants(opts.categorySlug);
    }

    const where: Record<string, unknown> = {
      type: opts.type,
      published: true,
      ...(categoryData ? { categoryId: { in: categoryData.ids } } : {}),
      ...(opts.featuredOnly ? { featured: true } : {}),
      ...(opts.q
        ? {
            OR: [
              { name: { contains: opts.q, mode: "insensitive" } },
              { shortDesc: { contains: opts.q, mode: "insensitive" } },
              { description: { contains: opts.q, mode: "insensitive" } },
              { tags: { has: opts.q } },
            ],
          }
        : {}),
    };

    const orderBy =
      opts.sort === "cheap"
        ? [{ price: "asc" as const }]
        : opts.sort === "expensive"
          ? [{ price: "desc" as const }]
          : opts.sort === "name"
            ? [{ name: "asc" as const }]
            : opts.sort === "popular"
              ? [{ views: "desc" as const }]
              : [{ featured: "desc" as const }, { order: "asc" as const }, { createdAt: "desc" as const }];

    const [rows, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * perPage,
        take: perPage,
        select: PRODUCT_CARD_SELECT,
      }),
      prisma.product.count({ where }),
    ]);

    const result: ProductsResult = {
      items: rows.map((r) => toCard(r as RawProduct)),
      total,
      pages: Math.max(1, Math.ceil(total / perPage)),
      category: categoryData,
    };

    if (cacheKey) {
      if (productsCache.size > 60) productsCache.clear();
      productsCache.set(cacheKey, { data: result, expiresAt: Date.now() + PRODUCTS_TTL_MS });
    }

    return result;
  } catch {
    return { items: [], total: 0, pages: 1, category: null };
  }
}

export async function getProductBySlug(slug: string, type?: "CATALOG" | "SHOP") {
  try {
    const product = await prisma.product.findFirst({
      where: { slug, published: true, ...(type ? { type } : {}) },
      include: {
        images: { orderBy: { order: "asc" } },
        specs: { orderBy: { order: "asc" } },
        category: { include: { parent: { select: { name: true, slug: true } } } },
      },
    });
    return product;
  } catch {
    return null;
  }
}

export async function getRelatedProducts(
  productId: string,
  categoryId: string | null,
  type: "CATALOG" | "SHOP"
): Promise<ProductCardData[]> {
  try {
    const rows = await prisma.product.findMany({
      where: {
        published: true,
        type,
        id: { not: productId },
        ...(categoryId ? { categoryId } : {}),
      },
      take: 4,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      select: PRODUCT_CARD_SELECT,
    });
    return rows.map((r) => toCard(r as RawProduct));
  } catch {
    return [];
  }
}

/** خواندن متن‌های پویا (مدل Content) با مقدار پیش‌فرض */
export async function getContentMap(group?: string): Promise<Record<string, string>> {
  try {
    const rows = await prisma.content.findMany({
      where: group ? { group } : undefined,
      select: { key: true, value: true },
    });
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  } catch {
    return {};
  }
}

export function text(map: Record<string, string>, key: string, fallback: string): string {
  const v = map[key];
  return v && v.trim().length > 0 ? v : fallback;
}
