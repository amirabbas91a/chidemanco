import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Newspaper, Tag } from "lucide-react";
import { getPostCategories, getPosts } from "@/lib/fetchers";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { Pagination } from "@/components/ui/Pagination";
import { CtaSection } from "@/components/home/Testimonials";
import { cn, formatDate, toFa, truncate } from "@/lib/utils";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.blog.title");
  const highlight = t("page.blog.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.blog.description") || undefined,
    alternates: { canonical: "/blog" },
  };
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const category = sp.category?.trim() || undefined;

  const [data, categories, t] = await Promise.all([
    getPosts(page, 9, category),
    getPostCategories(),
    getT(),
  ]);

  const txt = pick(t, "page.blog.");
  const emptyTitle = category ? txt.emptyInCategory : txt.emptyTitle;
  const hasEmptyText = Boolean(emptyTitle || txt.emptyDesc);

  return (
    <>
      <PageHero
        eyebrow={txt.eyebrow}
        title={txt.title}
        highlight={txt.highlight}
        description={txt.description}
        crumbs={[{ title: txt.crumb }]}
      />

      <section className="pb-14">
        <div className="container-luxe">
          {categories.length > 0 && (
            <div className="mb-8 flex flex-wrap items-center gap-2">
              {txt.allChip && (
                <Link
                  href="/blog"
                  className={cn("chip", !category && "border-gold-400/40 text-gold-200")}
                >
                  {txt.allChip}
                </Link>
              )}
              {categories.map((c) => (
                <Link
                  key={c}
                  href={`/blog?category=${encodeURIComponent(c)}`}
                  className={cn("chip", category === c && "border-gold-400/40 text-gold-200")}
                >
                  {c}
                </Link>
              ))}
            </div>
          )}

          {data.items.length === 0 ? (
            hasEmptyText && (
              <GlassCard className="px-6 py-16 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/35">
                  <Newspaper className="h-6 w-6" strokeWidth={1.5} />
                </span>
                {emptyTitle && (
                  <h2 className="mt-4 text-base font-black text-white">{emptyTitle}</h2>
                )}
                {txt.emptyDesc && (
                  <p className="mx-auto mt-3 max-w-lg text-[12px] leading-[2.1] text-white/45">
                    {txt.emptyDesc}
                  </p>
                )}
                {category && txt.allChip && (
                  <Link href="/blog" className="btn-glass mt-6 inline-flex">
                    {txt.allChip}
                  </Link>
                )}
              </GlassCard>
            )
          ) : (
            <>
              {txt.countSuffix && (
                <p className="mb-6 text-[11.5px] text-white/40">
                  {toFa(data.total)} {txt.countSuffix}
                  {category ? ` ${txt.inCategoryPrefix} «${category}»` : ""}
                </p>
              )}

              <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {data.items.map((p) => (
                  <RevealItem key={p.id}>
                    <GlassCard className="group h-full overflow-hidden" as="article">
                      <Link href={`/blog/${p.slug}`} className="flex h-full flex-col">
                        <span className="relative block aspect-[16/10] overflow-hidden">
                          <SmartImage
                            src={p.cover}
                            alt={p.title}
                            className="transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.06]"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                          {p.category && (
                            <span className="badge-gold absolute right-3 top-3">{p.category}</span>
                          )}
                        </span>

                        <span className="flex flex-1 flex-col p-5">
                          <span className="block text-[13.5px] font-bold leading-[1.95] text-white transition-colors group-hover:text-gold-200">
                            {p.title}
                          </span>
                          {p.excerpt && (
                            <span className="mt-2 block text-[11.5px] leading-[2] text-white/45">
                              {truncate(p.excerpt, 108)}
                            </span>
                          )}

                          <span className="mt-auto flex items-center gap-3 border-t border-white/[0.07] pt-3.5 text-[10.5px] text-white/40">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-gold-300" />
                              {toFa(p.readTime)} {txt.readTimeSuffix}
                            </span>
                            <span>{formatDate(p.publishedAt)}</span>
                            {txt.readCta && (
                              <span className="mr-auto inline-flex items-center gap-1 text-gold-300">
                                {txt.readCta}
                                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                              </span>
                            )}
                          </span>
                        </span>
                      </Link>
                    </GlassCard>
                  </RevealItem>
                ))}
              </RevealGroup>

              <Pagination
                page={page}
                pages={data.pages}
                basePath="/blog"
                query={{ category }}
              />

              {categories.length > 0 && txt.tagsTitle && (
                <div className="mt-12 flex flex-wrap items-center gap-2 text-[11px] text-white/35">
                  <Tag className="h-3.5 w-3.5 text-gold-300" />
                  {txt.tagsTitle}
                  {categories.slice(0, 8).map((c) => (
                    <Link
                      key={c}
                      href={`/blog?category=${encodeURIComponent(c)}`}
                      className="hover:text-gold-200"
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
