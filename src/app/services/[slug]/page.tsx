import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, PhoneCall } from "lucide-react";
import { getServiceBySlug, getServices } from "@/lib/fetchers";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaSection } from "@/components/home/Testimonials";
import { resolveIcon } from "@/lib/icons";
import { truncate } from "@/lib/utils";

export const revalidate = 300;
export const dynamicParams = true;

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = await getServiceBySlug(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.excerpt || truncate(s.content ?? "", 155) || undefined,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const [all, t, site] = await Promise.all([getServices(), getT(), getSiteInfo()]);
  const txt = pick(t, "page.services.");

  const others = all.filter((s) => s.slug !== slug).slice(0, 4);
  const benefits = [1, 2, 3, 4]
    .map((n) => txt[`benefit${n}`] ?? "")
    .filter((b) => b.trim().length > 0);

  const Icon = resolveIcon(service.icon);
  const hasActions = Boolean((site.phoneHref && txt.detailPhoneCta) || txt.detailBackCta);
  const hasAsidePhone = Boolean(site.phoneHref && (txt.asidePhoneTitle || site.phoneFa));

  return (
    <>
      <PageHero
        eyebrow={txt.detailEyebrow}
        title={service.title}
        description={service.excerpt ?? undefined}
        crumbs={[{ title: txt.crumb, href: "/services" }, { title: service.title }]}
      />

      <section className="pb-12">
        <div className="container-luxe">
          <div className="grid gap-7 lg:grid-cols-[1fr_19rem]">
            <div>
              {service.cover && (
                <Reveal>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[1.85rem] border border-white/10">
                    <SmartImage src={service.cover} alt={service.title} priority />
                  </div>
                </Reveal>
              )}

              <Reveal className={service.cover ? "mt-7" : ""}>
                <GlassCard className="p-6 md:p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-400/25 bg-gold-400/10 text-gold-200">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>

                  {service.content ? (
                    <div
                      className="rich-content mt-5 text-[13px]"
                      dangerouslySetInnerHTML={{ __html: service.content }}
                    />
                  ) : (
                    (service.excerpt || txt.detailFallback) && (
                      <div className="mt-5 space-y-4 text-[12.5px] leading-[2.2] text-white/55">
                        {service.excerpt && <p>{service.excerpt}</p>}
                        {txt.detailFallback && <p>{txt.detailFallback}</p>}
                      </div>
                    )
                  )}

                  {benefits.length > 0 && (
                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {benefits.map((b) => (
                        <li
                          key={b}
                          className="glass-soft flex items-start gap-2.5 rounded-2xl px-4 py-3 text-[11.5px] leading-[1.95] text-white/60"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </GlassCard>
              </Reveal>

              {hasActions && (
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  {site.phoneHref && txt.detailPhoneCta && (
                    <a href={site.phoneHref} className="btn-primary">
                      <PhoneCall className="h-4 w-4" />
                      {txt.detailPhoneCta}
                    </a>
                  )}
                  {txt.detailBackCta && (
                    <Link href="/services" className="btn-glass">
                      {txt.detailBackCta}
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {others.length > 0 && (
                <GlassCard className="p-5">
                  {txt.othersTitle && (
                    <h2 className="mb-4 text-[13.5px] font-black text-white">{txt.othersTitle}</h2>
                  )}
                  <ul className="space-y-2.5">
                    {others.map((o) => {
                      const OIcon = resolveIcon(o.icon);
                      return (
                        <li key={o.slug}>
                          <Link
                            href={`/services/${o.slug}`}
                            className="group flex items-center gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-3 text-[12px] font-bold text-white/65 transition hover:border-gold-400/30 hover:text-gold-200"
                          >
                            <OIcon className="h-4 w-4 text-gold-300" strokeWidth={1.6} />
                            {o.title}
                            <ArrowLeft className="mr-auto h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </GlassCard>
              )}

              {hasAsidePhone && (
                <GlassCard className="p-5 text-center">
                  {txt.asidePhoneTitle && (
                    <p className="text-[11.5px] leading-[2.1] text-white/45">
                      {txt.asidePhoneTitle}
                    </p>
                  )}
                  <a
                    href={site.phoneHref}
                    className="mt-2 block text-lg font-black text-gradient-gold"
                    dir="ltr"
                  >
                    {site.phoneFa}
                  </a>
                  {site.workHours && (
                    <span className="mt-2 block text-[10.5px] text-white/35">{site.workHours}</span>
                  )}
                </GlassCard>
              )}
            </aside>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
