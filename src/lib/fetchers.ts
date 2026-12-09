import "server-only";

import { prisma } from "./prisma";

/** اجرای ایمن کوئری — در صورت نبود پایگاه داده مقدار پیش‌فرض برمی‌گردد */
export async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

// ============================ پروژه‌ها ====================================

export async function getProjects(page = 1, perPage = 9) {
  return safe(
    async () => {
      const where = { published: true };
      const [items, total] = await Promise.all([
        prisma.project.findMany({
          where,
          orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
          skip: (page - 1) * perPage,
          take: perPage,
        }),
        prisma.project.count({ where }),
      ]);
      return { items, total, pages: Math.max(1, Math.ceil(total / perPage)) };
    },
    { items: [] as Awaited<ReturnType<typeof prisma.project.findMany>>, total: 0, pages: 1 }
  );
}

export async function getProjectBySlug(slug: string) {
  return safe(() => prisma.project.findFirst({ where: { slug, published: true } }), null);
}

export async function getOtherProjects(id: string, take = 3) {
  return safe(
    () =>
      prisma.project.findMany({
        where: { published: true, id: { not: id } },
        orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
        take,
      }),
    []
  );
}

// ============================ وبلاگ ======================================

export async function getPosts(page = 1, perPage = 9, category?: string) {
  return safe(
    async () => {
      const where = { published: true, ...(category ? { category } : {}) };
      const [items, total] = await Promise.all([
        prisma.post.findMany({
          where,
          orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
          skip: (page - 1) * perPage,
          take: perPage,
        }),
        prisma.post.count({ where }),
      ]);
      return { items, total, pages: Math.max(1, Math.ceil(total / perPage)) };
    },
    { items: [] as Awaited<ReturnType<typeof prisma.post.findMany>>, total: 0, pages: 1 }
  );
}

export async function getPostBySlug(slug: string) {
  return safe(
    () =>
      prisma.post.findFirst({
        where: { slug, published: true },
        include: { author: { select: { firstName: true, lastName: true } } },
      }),
    null
  );
}

export async function getRelatedPosts(id: string, take = 3) {
  return safe(
    () =>
      prisma.post.findMany({
        where: { published: true, id: { not: id } },
        orderBy: { publishedAt: "desc" },
        take,
      }),
    []
  );
}

export async function getPostCategories() {
  return safe(
    async () => {
      const rows = await prisma.post.findMany({
        where: { published: true, category: { not: null } },
        select: { category: true },
        distinct: ["category"],
      });
      return rows.map((r) => r.category).filter((c): c is string => Boolean(c));
    },
    []
  );
}

// ============================ سایر بخش‌ها =================================

export async function getCatalogs() {
  return safe(
    () =>
      prisma.catalog.findMany({
        where: { published: true },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      }),
    []
  );
}

export async function getVideos() {
  return safe(
    () =>
      prisma.video.findMany({
        where: { published: true },
        orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
      }),
    []
  );
}

export async function getServices() {
  return safe(
    () =>
      prisma.service.findMany({
        where: { published: true },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      }),
    []
  );
}

export async function getServiceBySlug(slug: string) {
  return safe(() => prisma.service.findFirst({ where: { slug, published: true } }), null);
}
