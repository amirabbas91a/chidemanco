import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getNavCategories, getProducts } from "@/lib/queries";
import { getT, pick, getSiteInfo } from "@/lib/content";
import { itemListLd } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterBar, SubcategoryPills } from "@/components/product/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { CtaSection } from "@/components/home/Testimonials";
import { PRODUCT_TAXONOMY } from "@/lib/taxonomy";
import { toFa } from "@/lib/utils";

export const revalidate = 120;
export const dynamicParams = true;

type Params = { slug: string };

async function findCategory(slug: string) {
  try {
    return await prisma.category.findUnique({
      where: { slug },
      include: {
        children: { where: { published: true }, orderBy: { order: "asc" } },
        parent: { select: { name: true, slug: true } },
      },
    });
  } catch {
    return null;
  }
}

/** جایگزین ثابت برای زمانی که پایگاه داده در دسترس نیست */
function fallbackCategory(slug: string) {
  for (const parent of PRODUCT_TAXONOMY) {
    if (parent.slug === slug) {
      return {
        name: parent.name,
        description: parent.description ?? null,
        children: parent.children.map((c) => ({ id: c.slug, name: c.name, slug: c.slug })),
        parent: null as { name: string; slug: string } | null,
      };
    }
    const child = parent.children.find((c) => c.slug === slug);
    if (child) {
      return {
        name: child.name,
        description: null,
        children: [] as { id: string; name: string; slug: string }[],
        parent: { name: parent.name, slug: parent.slug },
      };
    }
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = (await findCategory(slug)) ?? fallbackCategory(slug);
  if (!cat) return { title: "دسته‌بندی یافت نشد" };
  return {
    title: `${cat.name} | مبلمان اداری چیدمان`,
    description:
      (("seoDescription" in cat ? cat.seoDescription : null) as string | null) ||
      cat.description ||
      `خرید و سفارش ${cat.name} با کیفیت و طراحی اختصاصی از مبلمان اداری چیدمان. استعلام قیمت: ۰۲۱۸۸۲۱۲۳۰۳`,
    alternates: { canonical: `/products/c/${slug}` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ page?: string; sort?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;

  const dbCat = await findCategory(slug);
  const cat = dbCat ?? fallbackCategory(slug);
  if (!cat) notFound();

  const [categories, data, t, site] = await Promise.all([
    getNavCategories("CATALOG"),
    getProducts({ type: "CATALOG", categorySlug: slug, page, perPage: 12, sort: sp.sort }),
    getT(),
    getSiteInfo(),
  ]);
  const txt = pick(t, "page.products.");

  const crumbs = [
    { title: txt.crumb, href: "/products" },
    ...(cat.parent ? [{ title: cat.parent.name, href: `/products/c/${cat.parent.slug}` }] : []),
    { title: cat.name },
  ];

  const listLd = itemListLd(
    data.items.map((p) => ({
      name: p.name,
      url: `${site.url}/products/${p.slug}`,
      image: p.image,
    })),
    cat.name
  );

  return (
    <>
      {listLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }}
        />
      )}

      <PageHero
        eyebrow={txt.categoryEyebrow}
        title={cat.name}
        description={cat.description ?? undefined}
        crumbs={crumbs}
      />

      <section className="pb-8">
        <div className="container-luxe">
          <SubcategoryPills basePath="/products" items={cat.children} />
          <FilterBar
            basePath="/products"
            categories={categories}
            activeSlug={slug}
            sort={sp.sort}
          />

          {txt.categoryCountSuffix && (
            <p className="mt-6 text-[11.5px] text-white/40">
              {toFa(data.total)} {txt.categoryCountSuffix} «{cat.name}»
            </p>
          )}

          <div className="mt-6">
            <ProductGrid products={data.items} />
          </div>

          <Pagination
            page={page}
            pages={data.pages}
            basePath={`/products/c/${slug}`}
            query={{ sort: sp.sort }}
          />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
