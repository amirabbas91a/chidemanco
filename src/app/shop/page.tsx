import type { Metadata } from "next";
import { getNavCategories, getProducts } from "@/lib/queries";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterBar } from "@/components/product/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { CtaSection } from "@/components/home/Testimonials";
import { resolveIcon } from "@/lib/icons";
import { toFa } from "@/lib/utils";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.shop.title");
  const highlight = t("page.shop.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.shop.description") || undefined,
    alternates: { canonical: "/shop" },
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; sort?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;

  const [categories, data, t] = await Promise.all([
    getNavCategories("SHOP"),
    getProducts({ type: "SHOP", page, perPage: 12, sort: sp.sort, q: sp.q }),
    getT(),
  ]);

  const txt = pick(t, "page.shop.");
  const perks = [1, 2, 3, 4]
    .map((n) => ({
      icon: txt[`perk${n}.icon`] ?? "",
      title: txt[`perk${n}.title`] ?? "",
      desc: txt[`perk${n}.desc`] ?? "",
    }))
    .filter((p) => p.title.trim().length > 0);

  return (
    <>
      <PageHero
        eyebrow={txt.eyebrow}
        title={txt.title}
        highlight={txt.highlight}
        description={txt.description}
        crumbs={[{ title: txt.crumb }]}
      >
        {perks.length > 0 && (
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map(({ icon, title, desc }) => {
              const Icon = resolveIcon(icon);
              return (
                <div
                  key={title}
                  className="glass-soft flex items-center gap-3 rounded-2xl px-4 py-3.5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold-400/25 bg-gold-400/[0.08] text-gold-300">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block text-[12.5px] font-bold text-white">{title}</span>
                    {desc && <span className="mt-0.5 block text-[10px] text-white/40">{desc}</span>}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </PageHero>

      <section className="pb-8">
        <div className="container-luxe">
          <FilterBar basePath="/shop" categories={categories} sort={sp.sort} isShop />

          {txt.countSuffix && (
            <p className="mt-6 text-[11.5px] text-white/40">
              {toFa(data.total)} {txt.countSuffix}
            </p>
          )}

          <div className="mt-6">
            <ProductGrid
              products={data.items}
              emptyTitle={txt.emptyTitle}
              emptyDesc={txt.emptyDesc}
            />
          </div>

          <Pagination
            page={page}
            pages={data.pages}
            basePath="/shop"
            query={{ sort: sp.sort, q: sp.q }}
          />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
