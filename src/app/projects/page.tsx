import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Building2, MapPin, Ruler } from "lucide-react";
import { getProjects } from "@/lib/fetchers";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { StatsRow } from "@/components/ui/StatsRow";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { Pagination } from "@/components/ui/Pagination";
import { CtaSection } from "@/components/home/Testimonials";
import { toFa, truncate } from "@/lib/utils";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.projects.title");
  const highlight = t("page.projects.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.projects.description") || undefined,
    alternates: { canonical: "/projects" },
  };
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const [data, t] = await Promise.all([getProjects(page, 9), getT()]);

  const txt = pick(t, "page.projects.");
  const hasEmptyText = Boolean(txt.emptyTitle || txt.emptyDesc);

  return (
    <>
      <PageHero
        eyebrow={txt.eyebrow}
        title={txt.title}
        highlight={txt.highlight}
        description={txt.description}
        crumbs={[{ title: txt.crumb }]}
      >
        <StatsRow className="mt-9" />
      </PageHero>

      <section className="pb-14">
        <div className="container-luxe">
          {data.items.length === 0 ? (
            hasEmptyText && (
              <GlassCard className="px-6 py-16 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/35">
                  <Building2 className="h-6 w-6" strokeWidth={1.5} />
                </span>
                {txt.emptyTitle && (
                  <h2 className="mt-4 text-base font-black text-white">{txt.emptyTitle}</h2>
                )}
                {txt.emptyDesc && (
                  <p className="mx-auto mt-3 max-w-lg text-[12px] leading-[2.1] text-white/45">
                    {txt.emptyDesc}
                  </p>
                )}
              </GlassCard>
            )
          ) : (
            <>
              {txt.countSuffix && (
                <p className="mb-6 text-[11.5px] text-white/40">
                  {toFa(data.total)} {txt.countSuffix}
                </p>
              )}
              <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {data.items.map((p) => (
                  <RevealItem key={p.id}>
                    <GlassCard className="group h-full overflow-hidden" as="article">
                      <Link href={`/projects/${p.slug}`} className="block">
                        <span className="relative block aspect-[4/3] overflow-hidden">
                          <SmartImage
                            src={p.cover}
                            alt={p.title}
                            className="transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.06]"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
                          {p.year && (
                            <span className="badge-gold absolute right-3 top-3">{toFa(p.year)}</span>
                          )}
                        </span>

                        <span className="block p-5">
                          <span className="block text-[14px] font-bold leading-[1.9] text-white transition-colors group-hover:text-gold-200">
                            {p.title}
                          </span>
                          {p.excerpt && (
                            <span className="mt-2 block text-[11.5px] leading-[2] text-white/45">
                              {truncate(p.excerpt, 110)}
                            </span>
                          )}

                          <span className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-3.5 text-[10.5px] text-white/40">
                            {p.location && (
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 text-gold-300" />
                                {p.location}
                              </span>
                            )}
                            {p.area && (
                              <span className="inline-flex items-center gap-1.5">
                                <Ruler className="h-3.5 w-3.5 text-gold-300" />
                                {toFa(p.area)}
                              </span>
                            )}
                            {txt.detailsCta && (
                              <span className="mr-auto inline-flex items-center gap-1 text-gold-300">
                                {txt.detailsCta}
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

              <Pagination page={page} pages={data.pages} basePath="/projects" />
            </>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
