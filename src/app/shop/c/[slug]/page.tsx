import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getNavCategories, getProducts } from "@/lib/queries";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterBar, SubcategoryPills } from "@/components/product/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { SHOP_TAXONOMY } from "@/lib/taxonomy";
import { toFa } from "@/lib/utils";

export const revalidate = 60;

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

function fallbackCategory(slug: string) {
  for (const parent of SHOP_TAXONOMY) {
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

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = (await findCategory(slug)) ?? fallbackCategory(slug);
  if (!cat) return { title: "دسته‌بندی یافت نشد" };
  return {
    title: `خرید ${cat.name} | فروشگاه آنلاین چیدمان`,
    description: cat.description || `خرید آنلاین ${cat.name} با قیمت مستقیم از کارخانه چیدمان.`,
    alternates: { canonical: `/shop/c/${slug}` },
  };
}

export default async function ShopCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ page?: string; sort?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;

  const cat = (await findCategory(slug)) ?? fallbackCategory(slug);
  if (!cat) notFound();

  const [categories, data, t] = await Promise.all([
    getNavCategories("SHOP"),
    getProducts({ type: "SHOP", categorySlug: slug, page, perPage: 12, sort: sp.sort }),
    getT(),
  ]);
  const txt = pick(t, "page.shop.");

  return (
    <>
      <PageHero
        eyebrow={txt.eyebrow}
        title={[txt.categoryTitlePrefix, cat.name].filter(Boolean).join(" ")}
        description={cat.description ?? undefined}
        crumbs={[
          { title: txt.crumb, href: "/shop" },
          ...(cat.parent ? [{ title: cat.parent.name, href: `/shop/c/${cat.parent.slug}` }] : []),
          { title: cat.name },
        ]}
      />

      <section className="pb-12">
        <div className="container-luxe">
          <SubcategoryPills basePath="/shop" items={cat.children} />
          <FilterBar
            basePath="/shop"
            categories={categories}
            activeSlug={slug}
            sort={sp.sort}
            isShop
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
            basePath={`/shop/c/${slug}`}
            query={{ sort: sp.sort }}
          />
        </div>
      </section>
    </>
  );
}
