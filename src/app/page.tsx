import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getNavCategories } from "@/lib/queries";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { Hero } from "@/components/home/Hero";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Testimonials, CtaSection } from "@/components/home/Testimonials";
import { SeoSection } from "@/components/home/SeoSection";

export const revalidate = 120;

export async function generateMetadata(): Promise<Metadata> {
  // عنوان صفحه اصلی به‌صورت صریح روی کلیدواژه‌ی هدف قفل شده است؛
  // مقدار پنل مدیریت (که شماره تلفن را هم در عنوان می‌گذاشت) دیگر
  // عنوان گوگل را خراب نمی‌کند. metadataBase از layout می‌آید، پس
  // canonical و OG به دامنه‌ی اصلی (www.chidemanco.ir) اشاره می‌کنند.
  return {
    // absolute تا template لایوت («| مبلمان اداری چیدمان») دوباره به
    // انتهای عنوان اضافه نشود و عنوان نهایی دقیقاً همین باشد.
    title: { absolute: "مبلمان اداری | طراحی، تولید و اجرای فضای اداری در تهران – چیدمان" },
    description:
      "مبلمان اداری چیدمان؛ طراحی، تولید و اجرای پارتیشن اداری، میز مدیریت و کارشناسی، صندلی اداری، کمد و فایلینگ در تهران. بازدید و طراحی سه‌بعدی رایگان و خدمات پس از فروش.",
    alternates: { canonical: "/" },
    openGraph: {
      title: "مبلمان اداری | طراحی، تولید و اجرای فضای اداری در تهران – چیدمان",
      description:
        "مبلمان اداری چیدمان؛ طراحی، تولید و اجرای پارتیشن اداری، میز مدیریت و کارشناسی، صندلی اداری، کمد و فایلینگ در تهران. بازدید و طراحی سه‌بعدی رایگان و خدمات پس از فروش.",
      images: [{ url: "/images/hero/hero-1.webp", alt: "نمونه اجرای مبلمان اداری چیدمان" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "مبلمان اداری | طراحی، تولید و اجرای فضای اداری در تهران – چیدمان",
      description:
        "مبلمان اداری چیدمان؛ طراحی، تولید و اجرای پارتیشن اداری، میز مدیریت و کارشناسی، صندلی اداری، کمد و فایلینگ در تهران.",
      images: ["/images/hero/hero-1.webp"],
    },
    robots: { index: true, follow: true },
  };
}

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

type HomeDbData = {
  projects: {
    id: string; title: string; slug: string; excerpt: string | null;
    cover: string | null; location: string | null; area: string | null; year: string | null;
  }[];
  posts: {
    id: string; title: string; slug: string; excerpt: string | null;
    cover: string | null; readTime: number; publishedAt: Date; category: string | null;
  }[];
  banner: { title: string | null; subtitle: string | null; text: string | null; image: string | null } | null;
};

let homeCache: { data: HomeDbData; expiresAt: number } | null = null;
const HOME_TTL_MS = 60_000;

async function getHomeDbData(): Promise<HomeDbData> {
  const now = Date.now();
  if (homeCache && homeCache.expiresAt > now) return homeCache.data;

  const [projects, posts, banner] = await Promise.all([
    safe(
      () =>
        prisma.project.findMany({
          where: { published: true },
          orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
          take: 3,
          select: {
            id: true, title: true, slug: true, excerpt: true,
            cover: true, location: true, area: true, year: true,
          },
        }),
      []
    ),
    safe(
      () =>
        prisma.post.findMany({
          where: { published: true },
          orderBy: { publishedAt: "desc" },
          take: 3,
          select: {
            id: true, title: true, slug: true, excerpt: true,
            cover: true, readTime: true, publishedAt: true, category: true,
          },
        }),
      []
    ),
    safe(
      () =>
        prisma.banner.findFirst({
          where: { position: "home-hero", active: true },
          orderBy: { order: "asc" },
          select: { title: true, subtitle: true, text: true, image: true },
        }),
      null
    ),
  ]);

  const data: HomeDbData = { projects, posts, banner };
  homeCache = { data, expiresAt: now + HOME_TTL_MS };
  return data;
}

export default async function HomePage() {
  const [categories, t, site, { projects, posts, banner }] = await Promise.all([
    getNavCategories("CATALOG"),
    getT(),
    getSiteInfo(),
    getHomeDbData(),
  ]);

  return (
    <>
      <Hero
        title={banner?.title || t("home.hero.title")}
        subtitle={banner?.subtitle || t("home.hero.subtitle")}
        description={banner?.text || t("home.hero.description")}
        image={banner?.image || t("home.hero.image") || null}
        txt={pick(t, "home.hero.")}
        phoneHref={site.phoneHref}
        phoneFa={site.phoneFa}
      />

      {/* صفحه اصلی فهرست محصولات را نشان نمی‌دهد؛ محصولات فقط در
          «محصولات» و «فروشگاه آنلاین» دیده می‌شوند. */}
      <CategoryShowcase categories={categories} txt={pick(t, "home.categories.")} />
      <ProcessSection txt={pick(t, "home.process.")} />
      <ProjectsPreview projects={projects} txt={pick(t, "home.projects.")} />
      <Testimonials />
      <BlogPreview posts={posts} txt={pick(t, "home.blog.")} />
      <SeoSection />
      <CtaSection />
    </>
  );
}
