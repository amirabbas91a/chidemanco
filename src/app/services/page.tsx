import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PhoneCall, Wrench } from "lucide-react";
import { getServices } from "@/lib/fetchers";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { StatsRow } from "@/components/ui/StatsRow";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/home/Testimonials";
import { resolveIcon } from "@/lib/icons";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.services.title");
  const highlight = t("page.services.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.services.description") || undefined,
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage() {
  const [db, t, site] = await Promise.all([getServices(), getT(), getSiteInfo()]);
  const txt = pick(t, "page.services.");

  const items = db.map((s) => ({
    slug: s.slug,
    title: s.title,
    icon: s.icon,
    excerpt: s.excerpt ?? "",
  }));

  const hasEmptyText = Boolean(txt.emptyTitle || txt.emptyDesc);
  const hasHelpBox = Boolean(txt.helpTitle || txt.helpDesc || site.phoneHref);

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
          {items.length === 0
            ? hasEmptyText && (
                <GlassCard className="px-6 py-16 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/35">
                    <Wrench className="h-6 w-6" strokeWidth={1.5} />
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
            : (
              <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => {
                  const Icon = resolveIcon(s.icon);
                  return (
                    <RevealItem key={s.slug}>
                      <GlassCard className="group h-full p-6" as="article">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-400/25 bg-gold-400/10 text-gold-200 transition-all duration-500 group-hover:scale-110 group-hover:border-gold-300/50">
                          <Icon className="h-5 w-5" strokeWidth={1.6} />
                        </span>
                        <h2 className="mt-5 text-[14px] font-bold text-white transition-colors group-hover:text-gold-200">
                          {s.title}
                        </h2>
                        {s.excerpt && (
                          <p className="mt-2.5 text-[11.5px] leading-[2.1] text-white/45">
                            {s.excerpt}
                          </p>
                        )}
                        {txt.detailCta && (
                          <Link
                            href={`/services/${s.slug}`}
                            className="mt-5 inline-flex items-center gap-1.5 text-[11.5px] font-bold text-gold-300"
                          >
                            {txt.detailCta}
                            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                          </Link>
                        )}
                      </GlassCard>
                    </RevealItem>
                  );
                })}
              </RevealGroup>
            )}

          {hasHelpBox && (
            <GlassCard className="mt-10 flex flex-wrap items-center justify-between gap-5 p-6 md:p-8">
              <div>
                {txt.helpTitle && (
                  <h2 className="text-[15px] font-black text-white">{txt.helpTitle}</h2>
                )}
                {txt.helpDesc && (
                  <p className="mt-2 text-[12px] leading-[2.1] text-white/45">{txt.helpDesc}</p>
                )}
              </div>
              {site.phoneHref && (
                <a href={site.phoneHref} className="btn-primary shrink-0">
                  <PhoneCall className="h-4 w-4" />
                  <span dir="ltr">{site.phoneFa}</span>
                </a>
              )}
            </GlassCard>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
