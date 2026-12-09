import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Eye, PhoneCall, Tag, UserRound } from "lucide-react";
import { getPostBySlug, getRelatedPosts } from "@/lib/fetchers";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaSection } from "@/components/home/Testimonials";
import { formatDate, toFa, truncate } from "@/lib/utils";

export const revalidate = 300;

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPostBySlug(slug);
  if (!p) return {};
  return {
    title: p.seoTitle || p.title || undefined,
    description: p.seoDescription || p.excerpt || truncate(p.content ?? "", 155) || undefined,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: p.title,
      publishedTime: p.publishedAt.toISOString(),
      images: p.cover ? [p.cover] : undefined,
    },
  };
}

export default async function PostDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [related, t, site] = await Promise.all([getRelatedPosts(post.id, 3), getT(), getSiteInfo()]);
  const txt = pick(t, "page.blog.");

  const author =
    post.author
      ? `${post.author.firstName} ${post.author.lastName}`.trim() || txt.authorFallback
      : txt.authorFallback;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt ?? truncate(post.content ?? "", 155),
    image: post.cover ? [post.cover] : undefined,
    datePublished: post.publishedAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    ...(author ? { author: { "@type": "Person", name: author } } : {}),
    ...(site.name ? { publisher: { "@type": "Organization", name: site.name } } : {}),
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={post.category ?? txt.detailEyebrow}
        title={post.title}
        description={post.excerpt ?? undefined}
        crumbs={[{ title: txt.crumb, href: "/blog" }, { title: post.title }]}
      />

      <section className="pb-12">
        <div className="container-luxe">
          <div className="grid gap-7 lg:grid-cols-[1fr_20rem]">
            <div>
              <Reveal>
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.85rem] border border-white/10">
                  <SmartImage src={post.cover} alt={post.title} priority />
                </div>
              </Reveal>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] text-white/40">
                {author && (
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound className="h-3.5 w-3.5 text-gold-300" />
                    {author}
                  </span>
                )}
                {txt.readTimeSuffix && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gold-300" />
                    {toFa(post.readTime)} {txt.readTimeSuffix}
                  </span>
                )}
                {txt.viewsSuffix && (
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-gold-300" />
                    {toFa(post.views)} {txt.viewsSuffix}
                  </span>
                )}
                <span>{formatDate(post.publishedAt)}</span>
              </div>

              {post.content && (
                <Reveal className="mt-7">
                  <GlassCard className="p-6 md:p-8">
                    <div
                      className="rich-content text-[13px]"
                      dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                  </GlassCard>
                </Reveal>
              )}

              {post.tags.length > 0 && txt.tagsLabel && (
                <div className="mt-7 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-white/35">
                    <Tag className="h-3.5 w-3.5 text-gold-300" />
                    {txt.tagsLabel}
                  </span>
                  {post.tags.map((tg) => (
                    <span key={tg} className="chip">{tg}</span>
                  ))}
                </div>
              )}

              {(site.phoneHref || txt.backCta) && (
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  {site.phoneHref && txt.consultCta && (
                    <a href={site.phoneHref} className="btn-primary">
                      <PhoneCall className="h-4 w-4" />
                      {txt.consultCta}
                    </a>
                  )}
                  {txt.backCta && (
                    <Link href="/blog" className="btn-glass">
                      {txt.backCta}
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {(site.phoneHref || txt.asideDesc) && (
                <GlassCard className="p-5">
                  {txt.asideTitle && (
                    <h2 className="mb-4 text-[13.5px] font-black text-white">{txt.asideTitle}</h2>
                  )}
                  {txt.asideDesc && (
                    <p className="text-[11.5px] leading-[2.1] text-white/45">{txt.asideDesc}</p>
                  )}
                  {site.phoneHref && (
                    <a href={site.phoneHref} className="btn-primary mt-4 w-full justify-center">
                      <span dir="ltr">{site.phoneFa}</span>
                    </a>
                  )}
                </GlassCard>
              )}

              {related.length > 0 && txt.relatedTitle && (
                <GlassCard className="p-5">
                  <h2 className="mb-4 text-[13.5px] font-black text-white">{txt.relatedTitle}</h2>
                  <ul className="space-y-3.5">
                    {related.map((r) => (
                      <li key={r.id}>
                        <Link
                          href={`/blog/${r.slug}`}
                          className="group flex items-start gap-3 text-[12px] leading-[1.95] text-white/60 transition-colors hover:text-gold-200"
                        >
                          <span className="relative mt-0.5 block h-12 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10">
                            <SmartImage src={r.cover} alt={r.title} />
                          </span>
                          <span className="block font-bold">{truncate(r.title, 60)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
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
