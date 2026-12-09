import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { safe } from "@/lib/fetchers";
import { getSiteInfo } from "@/lib/content";
import { PRODUCT_TAXONOMY, SHOP_TAXONOMY } from "@/lib/taxonomy";
import { ARTICLES } from "@/lib/articles";

export const revalidate = 3600;

const STATIC_PATHS: { path: string; priority: number; freq: MetadataRoute.Sitemap[0]["changeFrequency"] }[] = [
  { path: "", priority: 1, freq: "daily" },
  { path: "/products", priority: 0.9, freq: "daily" },
  { path: "/shop", priority: 0.9, freq: "daily" },
  { path: "/projects", priority: 0.8, freq: "weekly" },
  { path: "/blog", priority: 0.8, freq: "daily" },
  { path: "/articles", priority: 0.8, freq: "daily" },
  { path: "/catalog", priority: 0.7, freq: "monthly" },
  { path: "/videos", priority: 0.6, freq: "monthly" },
  { path: "/services", priority: 0.7, freq: "monthly" },
  { path: "/contact", priority: 0.7, freq: "monthly" },
  { path: "/track", priority: 0.4, freq: "monthly" },
  // صفحات ورود/ثبت‌نام از سایت‌مپ حذف شدند: صفحه‌ی فرود نیستند و
  // بودجه‌ی خزش گوگل را روی صفحات پول‌ساز (محصول، دسته، خدمات) نگه می‌داریم.
  // خود صفحات همچنان در دسترس‌اند، فقط در سایت‌مپ معرفی نمی‌شوند.
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const site = await getSiteInfo();
  const base = site.url;

  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map((s) => ({
    url: `${base}${s.path}`,
    lastModified: now,
    changeFrequency: s.freq,
    priority: s.priority,
  }));

  // دسته‌بندی‌ها (پایگاه داده و در نبود آن، درخت ثابت)
  const categories = await safe(
    () =>
      prisma.category.findMany({
        where: { published: true },
        select: { slug: true, section: true, updatedAt: true },
      }),
    [] as { slug: string; section: string; updatedAt: Date }[]
  );

  if (categories.length > 0) {
    categories.forEach((c) => {
      const prefix = c.section === "SHOP" ? "/shop/c" : "/products/c";
      entries.push({
        url: `${base}${prefix}/${c.slug}`,
        lastModified: c.updatedAt,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });
  } else {
    PRODUCT_TAXONOMY.forEach((p) => {
      entries.push({ url: `${base}/products/c/${p.slug}`, lastModified: now, priority: 0.7 });
      p.children.forEach((c) =>
        entries.push({ url: `${base}/products/c/${c.slug}`, lastModified: now, priority: 0.6 })
      );
    });
    SHOP_TAXONOMY.forEach((p) => {
      entries.push({ url: `${base}/shop/c/${p.slug}`, lastModified: now, priority: 0.7 });
    });
  }

  const products = await safe(
    () =>
      prisma.product.findMany({
        where: { published: true },
        select: { slug: true, type: true, updatedAt: true },
        take: 3000,
      }),
    [] as { slug: string; type: string; updatedAt: Date }[]
  );
  products.forEach((p) =>
    entries.push({
      url: `${base}${p.type === "SHOP" ? "/shop" : "/products"}/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly",
      priority: 0.75,
    })
  );

  const posts = await safe(
    () =>
      prisma.post.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
        take: 1000,
      }),
    [] as { slug: string; updatedAt: Date }[]
  );
  posts.forEach((p) =>
    entries.push({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  const projects = await safe(
    () =>
      prisma.project.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
        take: 1000,
      }),
    [] as { slug: string; updatedAt: Date }[]
  );
  projects.forEach((p) =>
    entries.push({
      url: `${base}/projects/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  const services = await safe(
    () =>
      prisma.service.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
    [] as { slug: string; updatedAt: Date }[]
  );
  services.forEach((s) =>
    entries.push({
      url: `${base}/services/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: "monthly",
      priority: 0.5,
    })
  );

  // مقالات ایستای روزانه — در پایگاه داده نیستند، پس دستی به سایت‌مپ می‌آیند.
  ARTICLES.forEach((a) =>
    entries.push({
      url: `${base}/articles/${a.slug}`,
      lastModified: new Date(`${a.date}T09:00:00+03:30`),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return entries;
}
