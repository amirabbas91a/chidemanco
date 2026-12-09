import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, BadgeCheck, Layers, Palette, Ruler, ShieldCheck, Sparkles, Tag,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "@/lib/queries";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { ProductGallery } from "@/components/product/ProductGallery";
import { SpecTable } from "@/components/product/SpecTable";
import { CallForPriceBox } from "@/components/product/CallForPriceBox";
import { ProductGrid } from "@/components/product/ProductGrid";
import { truncate } from "@/lib/utils";

export const revalidate = 120;

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug, "CATALOG");
  if (!p) return {};
  return {
    title: p.seoTitle || p.name || undefined,
    description:
      p.seoDescription || p.shortDesc || truncate(p.description ?? "", 155) || undefined,
    alternates: { canonical: `/products/${slug}` },
    openGraph: {
      title: p.name,
      description: p.shortDesc ?? undefined,
      images: p.images[0]?.url ? [p.images[0].url] : undefined,
    },
  };
}

export default async function CatalogProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug, "CATALOG");
  if (!product) notFound();

  const [related, t, site] = await Promise.all([
    getRelatedProducts(product.id, product.categoryId, "CATALOG"),
    getT(),
    getSiteInfo(),
  ]);
  const txt = pick(t, "page.products.");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDesc || truncate(product.description ?? "", 200),
    image: product.images.map((i) => i.url),
    ...(site.name ? { brand: { "@type": "Brand", name: site.name } } : {}),
    ...(product.category?.name ? { category: product.category.name } : {}),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "IRR",
      priceSpecification: { "@type": "PriceSpecification", valueAddedTaxIncluded: true },
      seller: {
        "@type": "Organization",
        ...(site.name ? { name: site.name } : {}),
        ...(site.phone ? { telephone: site.phone } : {}),
      },
    },
  };

  const crumbs = [
    { title: txt.crumb, href: "/products" },
    ...(product.category?.parent
      ? [{ title: product.category.parent.name, href: `/products/c/${product.category.parent.slug}` }]
      : []),
    ...(product.category
      ? [{ title: product.category.name, href: `/products/c/${product.category.slug}` }]
      : []),
    { title: product.name },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow={product.category?.name ?? txt.detailEyebrowFallback}
        title={product.name}
        description={product.shortDesc ?? undefined}
        crumbs={crumbs}
      />

      <section className="pb-10">
        <div className="container-luxe">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <ProductGallery
                  images={product.images}
                  name={product.name}
                  badge={product.featured ? txt.featuredBadge || undefined : undefined}
                />
              </Reveal>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <Reveal direction="left">
                <GlassCard className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {product.code && (
                      <span className="badge">
                        <Tag className="h-3 w-3" /> {txt.codePrefix} {product.code}
                      </span>
                    )}
                    {product.category && (
                      <Link href={`/products/c/${product.category.slug}`} className="badge-gold">
                        <Layers className="h-3 w-3" /> {product.category.name}
                      </Link>
                    )}
                    {product.featured && txt.featuredBadge && (
                      <span className="badge-gold">
                        <Sparkles className="h-3 w-3" /> {t("card.featured")}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-lg font-black leading-[1.8] text-white">{product.name}</h2>

                  {product.shortDesc && (
                    <p className="mt-3 text-[12.5px] leading-[2.1] text-white/55">{product.shortDesc}</p>
                  )}

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4 text-[11.5px] text-white/55">
                    {product.material && (
                      <li className="flex items-center gap-2.5">
                        <Layers className="h-4 w-4 shrink-0 text-gold-300" />
                        {txt.materialLabel} <span className="text-white/80">{product.material}</span>
                      </li>
                    )}
                    {product.dimensions && (
                      <li className="flex items-center gap-2.5">
                        <Ruler className="h-4 w-4 shrink-0 text-gold-300" />
                        {txt.dimensionsLabel} <span className="text-white/80">{product.dimensions}</span>
                      </li>
                    )}
                    {product.warranty && (
                      <li className="flex items-center gap-2.5">
                        <ShieldCheck className="h-4 w-4 shrink-0 text-gold-300" />
                        {txt.warrantyLabel} <span className="text-white/80">{product.warranty}</span>
                      </li>
                    )}
                    {product.colors.length > 0 && (
                      <li className="flex items-start gap-2.5">
                        <Palette className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                        <span className="flex flex-wrap gap-1.5">
                          {txt.colorsLabel}
                          {product.colors.map((c) => (
                            <span
                              key={c}
                              className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10.5px] text-white/75"
                            >
                              {c}
                            </span>
                          ))}
                        </span>
                      </li>
                    )}
                    {txt.customizable && (
                      <li className="flex items-center gap-2.5">
                        <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-300" />
                        {txt.customizable}
                      </li>
                    )}
                  </ul>
                </GlassCard>
              </Reveal>

              <Reveal direction="left" delay={0.08}>
                <CallForPriceBox productName={product.name} />
              </Reveal>
            </div>
          </div>

          {product.description && (
            <Reveal className="mt-10">
              <GlassCard className="p-6 md:p-8">
                {txt.descTitle && (
                  <h2 className="mb-5 flex items-center gap-2.5 text-[15px] font-bold text-white">
                    <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
                    {txt.descTitle}
                  </h2>
                )}
                <div
                  className="rich-content text-[13px]"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </GlassCard>
            </Reveal>
          )}

          <Reveal className="mt-6">
            <SpecTable
              specs={product.specs}
              extra={[
                { key: txt.materialLabel.replace(/:$/, ""), value: product.material },
                { key: txt.dimensionsLabel.replace(/:$/, ""), value: product.dimensions },
                { key: txt.warrantyLabel.replace(/:$/, ""), value: product.warranty },
                { key: txt.codePrefix.replace(/:$/, ""), value: product.code },
              ]}
            />
          </Reveal>

          {product.tags.length > 0 && txt.tagsLabel && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-white/35">{txt.tagsLabel}</span>
              {product.tags.map((tg) => (
                <Link key={tg} href={`/products?q=${encodeURIComponent(tg)}`} className="chip">
                  {tg}
                </Link>
              ))}
            </div>
          )}

          {related.length > 0 && (txt.relatedTitle || txt.relatedMoreCta) && (
            <div className="mt-16">
              {(txt.relatedTitle || txt.relatedMoreCta) && (
                <div className="mb-7 flex items-end justify-between gap-4">
                  {txt.relatedTitle && (
                    <h2 className="text-xl font-black text-white">{txt.relatedTitle}</h2>
                  )}
                  {txt.relatedMoreCta && (
                    <Link
                      href={product.category ? `/products/c/${product.category.slug}` : "/products"}
                      className="group inline-flex items-center gap-1.5 text-[12px] text-gold-300 hover:text-gold-200"
                    >
                      {txt.relatedMoreCta}
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    </Link>
                  )}
                </div>
              )}
              <ProductGrid products={related} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
