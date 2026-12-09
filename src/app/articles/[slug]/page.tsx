import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, PhoneCall, Tag } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/lib/articles";
import { getSiteInfo } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaSection } from "@/components/home/Testimonials";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticleBySlug(slug);
  if (!a) return {};
  return {
    title: a.seoTitle || a.title,
    description: a.seoDescription || a.excerpt,
    alternates: { canonical: `/articles/${slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt,
      images: a.cover ? [a.cover] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const site = await getSiteInfo();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: article.cover ? [article.cover] : undefined,
    datePublished: `${article.date}T09:00:00+03:30`,
    ...(site.name ? { publisher: { "@type": "Organization", name: site.name } } : {}),
    mainEntityOfPage: `${site.url}/articles/${article.slug}`,
  };

  const faqLd =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const others = ARTICLES.filter((x) => x.slug !== article.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        crumbs={[{ title: "مقالات", href: "/articles" }, { title: article.title }]}
      />

      <section className="pb-12">
        <div className="container-luxe">
          <div className="grid gap-7 lg:grid-cols-[1fr_20rem]">
            <div>
              {article.cover && (
                <Reveal>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[1.85rem] border border-white/10">
                    <SmartImage src={article.cover} alt={article.title} priority />
                  </div>
                </Reveal>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] text-white/40">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-gold-300" /> {article.readTime} دقیقه مطالعه
                </span>
                <span>{article.date}</span>
              </div>

              <Reveal className="mt-7">
                <GlassCard className="p-6 md:p-8">
                  <div
                    className="rich-content text-[13px]"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                  />
                </GlassCard>
              </Reveal>

              {article.tags.length > 0 && (
                <div className="mt-7 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-white/35">
                    <Tag className="h-3.5 w-3.5 text-gold-300" />
                  </span>
                  {article.tags.map((tg) => (
                    <span key={tg} className="chip">
                      {tg}
                    </span>
                  ))}
                </div>
              )}

              {site.phoneHref && (
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a href={site.phoneHref} className="btn-primary">
                    <PhoneCall className="h-4 w-4" /> مشاوره و بازدید رایگان
                  </a>
                  <Link href="/contact" className="btn-glass">
                    تماس با چیدمان
                  </Link>
                </div>
              )}
            </div>

            <aside>
              <GlassCard className="p-5">
                <h2 className="text-[14px] font-black text-white">مقالات دیگر</h2>
                <ul className="mt-4 space-y-3">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/articles/${o.slug}`}
                        className="block text-[12.5px] leading-[1.9] text-white/65 hover:text-gold-200"
                      >
                        {o.title}
                      </Link>
                    </li>
                  ))}
                  {others.length === 0 && (
                    <li className="text-[12px] text-white/45">
                      به‌زودی مقالات بیشتری درباره‌ی مبلمان اداری منتشر می‌شود.
                    </li>
                  )}
                </ul>
                <Link href="/products" className="btn-glass mt-6 inline-block">
                  مشاهده محصولات مبلمان اداری
                </Link>
              </GlassCard>
            </aside>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
