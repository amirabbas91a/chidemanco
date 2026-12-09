import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, CalendarDays, MapPin, Ruler, UserRound } from "lucide-react";
import { getOtherProjects, getProjectBySlug } from "@/lib/fetchers";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaSection } from "@/components/home/Testimonials";
import { toFa, truncate } from "@/lib/utils";

export const revalidate = 300;

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) return {};
  return {
    title: p.seoTitle || p.title || undefined,
    description: p.seoDescription || p.excerpt || truncate(p.content ?? "", 155) || undefined,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: p.title, images: p.cover ? [p.cover] : undefined },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const [others, t, site] = await Promise.all([
    getOtherProjects(project.id, 3),
    getT(),
    getSiteInfo(),
  ]);
  const txt = pick(t, "page.projects.");

  const facts = [
    { Icon: UserRound, label: t("page.projects.clientLabel"), value: project.client },
    { Icon: MapPin, label: t("page.projects.locationLabel"), value: project.location },
    {
      Icon: Ruler,
      label: t("page.projects.areaLabel"),
      value: project.area ? toFa(project.area) : null,
    },
    {
      Icon: CalendarDays,
      label: t("page.projects.yearLabel"),
      value: project.year ? toFa(project.year) : null,
    },
  ].filter((f) => Boolean(f.value) && Boolean(f.label));

  const hasActions = Boolean((site.phoneHref && txt.similarCta) || txt.backCta);

  return (
    <>
      <PageHero
        eyebrow={txt.detailEyebrow}
        title={project.title}
        description={project.excerpt ?? undefined}
        crumbs={[{ title: txt.crumb, href: "/projects" }, { title: project.title }]}
      />

      <section className="pb-12">
        <div className="container-luxe">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.85rem] border border-white/10">
              <SmartImage src={project.cover} alt={project.title} priority />
            </div>
          </Reveal>

          {facts.length > 0 && (
            <Reveal className="mt-6">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map(({ Icon, label, value }) => (
                  <div key={label} className="glass-soft rounded-2xl px-4 py-3.5">
                    <span className="flex items-center gap-2 text-[10.5px] text-white/40">
                      <Icon className="h-3.5 w-3.5 text-gold-300" />
                      {label}
                    </span>
                    <span className="mt-1.5 block text-[13px] font-bold text-white">{value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {project.services.length > 0 && txt.servicesLabel && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-white/35">{txt.servicesLabel}</span>
              {project.services.map((s) => (
                <span key={s} className="badge-gold">{s}</span>
              ))}
            </div>
          )}

          {project.content && (
            <Reveal className="mt-8">
              <GlassCard className="p-6 md:p-8">
                {txt.contentTitle && (
                  <h2 className="mb-5 flex items-center gap-2.5 text-[15px] font-bold text-white">
                    <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
                    {txt.contentTitle}
                  </h2>
                )}
                <div
                  className="rich-content text-[13px]"
                  dangerouslySetInnerHTML={{ __html: project.content }}
                />
              </GlassCard>
            </Reveal>
          )}

          {project.gallery.length > 0 && (
            <div className="mt-10">
              {txt.galleryTitle && (
                <h2 className="mb-5 text-lg font-black text-white">{txt.galleryTitle}</h2>
              )}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.gallery.map((src, i) => (
                  <Reveal key={`${src}-${i}`} delay={i * 0.05}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                      <SmartImage src={src} alt={`${project.title} — تصویر ${i + 1}`} />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {hasActions && (
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {site.phoneHref && txt.similarCta && (
                <a href={site.phoneHref} className="btn-primary">
                  <Building2 className="h-4 w-4" />
                  {txt.similarCta}
                </a>
              )}
              {txt.backCta && (
                <Link href="/projects" className="btn-glass">
                  {txt.backCta}
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              )}
            </div>
          )}

          {others.length > 0 && (
            <div className="mt-16">
              {txt.othersTitle && (
                <h2 className="mb-7 text-xl font-black text-white">{txt.othersTitle}</h2>
              )}
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((o) => (
                  <GlassCard key={o.id} className="group overflow-hidden" as="article">
                    <Link href={`/projects/${o.slug}`} className="block">
                      <span className="relative block aspect-[4/3] overflow-hidden">
                        <SmartImage
                          src={o.cover}
                          alt={o.title}
                          className="transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.06]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                      </span>
                      <span className="block p-5 text-[13.5px] font-bold text-white transition-colors group-hover:text-gold-200">
                        {o.title}
                      </span>
                    </Link>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
