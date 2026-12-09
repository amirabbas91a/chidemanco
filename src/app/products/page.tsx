import type { Metadata } from "next";
import { getNavCategories, getProducts } from "@/lib/queries";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { itemListLd } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterBar } from "@/components/product/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { CtaSection } from "@/components/home/Testimonials";
import { toFa } from "@/lib/utils";

export const revalidate = 120;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.products.title");
  const highlight = t("page.products.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.products.description") || undefined,
    alternates: { canonical: "/products" },
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; sort?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;

  const [categories, data, t, site] = await Promise.all([
    getNavCategories("CATALOG"),
    getProducts({ type: "CATALOG", page, perPage: 12, sort: sp.sort, q: sp.q }),
    getT(),
    getSiteInfo(),
  ]);

  const txt = pick(t, "page.products.");
  const listLd = itemListLd(
    data.items.map((p) => ({
      name: p.name,
      url: `${site.url}/products/${p.slug}`,
      image: p.image,
    })),
    [txt.title, txt.highlight].filter(Boolean).join(" ") || undefined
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
        eyebrow={txt.eyebrow}
        title={txt.title}
        highlight={txt.highlight}
        description={txt.description}
        crumbs={[{ title: txt.crumb }]}
      />

      <section className="pb-8">
        <div className="container-luxe">
          <FilterBar basePath="/products" categories={categories} sort={sp.sort} />

          {txt.countSuffix && (
            <p className="mt-6 text-[11.5px] text-white/40">
              {toFa(data.total)} {txt.countSuffix}
            </p>
          )}

          <div className="mt-6">
            <ProductGrid products={data.items} />
          </div>

          <Pagination
            page={page}
            pages={data.pages}
            basePath="/products"
            query={{ sort: sp.sort, q: sp.q }}
          />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
