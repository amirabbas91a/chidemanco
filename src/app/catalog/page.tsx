import type { Metadata } from "next";
import { BookOpen, Download, FileText, Layers, PhoneCall } from "lucide-react";
import { getCatalogs } from "@/lib/fetchers";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaSection } from "@/components/home/Testimonials";
import { toFa } from "@/lib/utils";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.catalog.title");
  const highlight = t("page.catalog.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.catalog.description") || undefined,
    alternates: { canonical: "/catalog" },
  };
}

export default async function CatalogPage() {
  const [catalogs, t, site] = await Promise.all([getCatalogs(), getT(), getSiteInfo()]);
  const txt = pick(t, "page.catalog.");
  const emptyCta = [txt.emptyCta, site.phoneFa].filter((s) => s && s.trim()).join(" — ");
  const hasEmptyText = Boolean(txt.emptyTitle || txt.emptyDesc || (site.phoneHref && emptyCta));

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
          {catalogs.length === 0 ? (
            hasEmptyText && (
              <GlassCard className="px-6 py-16 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/35">
                  <BookOpen className="h-6 w-6" strokeWidth={1.5} />
                </span>
                {txt.emptyTitle && (
                  <h2 className="mt-4 text-base font-black text-white">{txt.emptyTitle}</h2>
                )}
                {txt.emptyDesc && (
                  <p className="mx-auto mt-3 max-w-lg text-[12px] leading-[2.1] text-white/45">
                    {txt.emptyDesc}
                  </p>
                )}
                {site.phoneHref && emptyCta && (
                  <a href={site.phoneHref} className="btn-primary mt-6 inline-flex">
                    <PhoneCall className="h-4 w-4" />
                    {emptyCta}
                  </a>
                )}
              </GlassCard>
            )
          ) : (
            <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {catalogs.map((c) => (
                <RevealItem key={c.id}>
                  <GlassCard className="group flex h-full flex-col overflow-hidden">
                    <span className="relative block aspect-[3/4] overflow-hidden">
                      <SmartImage
                        src={c.cover}
                        alt={c.title}
                        className="transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.05]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/15 to-transparent" />
                      {c.year && <span className="badge-gold absolute right-3 top-3">{toFa(c.year)}</span>}
                    </span>

                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="text-[13.5px] font-bold leading-[1.9] text-white">{c.title}</h2>
                      {c.description && (
                        <p className="mt-2 text-[11.5px] leading-[2] text-white/45">{c.description}</p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-3.5 text-[10.5px] text-white/40">
                        {c.pages && (
                          <span className="inline-flex items-center gap-1.5">
                            <Layers className="h-3.5 w-3.5 text-gold-300" />
                            {toFa(c.pages)} {txt.pagesSuffix}
                          </span>
                        )}
                        {c.fileSize && (
                          <span className="inline-flex items-center gap-1.5">
                            <FileText className="h-3.5 w-3.5 text-gold-300" />
                            {toFa(c.fileSize)}
                          </span>
                        )}
                        {c.downloads > 0 && (
                          <span>
                            {toFa(c.downloads)} {txt.downloadsSuffix}
                          </span>
                        )}
                      </div>

                      {txt.download && (
                        <a
                          href={c.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="btn-primary mt-5 w-full justify-center"
                        >
                          <Download className="h-4 w-4" />
                          {txt.download}
                        </a>
                      )}
                    </div>
                  </GlassCard>
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
