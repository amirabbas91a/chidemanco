import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { formatDate, toFa } from "@/lib/utils";
import type { TextMap } from "@/lib/content";

export type PostCardData = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover: string | null;
  readTime: number;
  publishedAt: Date | string;
  category: string | null;
};

export function BlogPreview({ posts, txt }: { posts: PostCardData[]; txt: TextMap }) {
  if (posts.length === 0) return null;

  return (
    <section className="section-py relative">
      <div className="container-luxe">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="start"
            eyebrow={txt.eyebrow}
            title={txt.title}
            highlight={txt.highlight}
            description={txt.description}
            className="md:max-w-2xl"
          />
          {txt.cta && (
            <Reveal direction="left">
              <Link href="/blog" className="btn-glass whitespace-nowrap">
                {txt.cta}
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Reveal>
          )}
        </div>

        <RevealGroup className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <RevealItem key={p.id}>
              <Link
                href={`/blog/${p.slug}`}
                className="group glass glow-border flex h-full flex-col overflow-hidden rounded-[1.85rem] transition-all duration-700 ease-luxe hover:-translate-y-2"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <SmartImage
                    src={p.cover}
                    alt={p.title}
                    sizes="(max-width: 768px) 92vw, 32vw"
                    className="transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.08]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950/85 to-transparent" />
                  {p.category && (
                    <span className="absolute bottom-3.5 right-3.5 badge-gold !py-1 !text-[10px]">
                      {p.category}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-[13.5px] font-bold leading-[1.9] text-white transition-colors group-hover:text-gold-200">
                    {p.title}
                  </h3>
                  {p.excerpt && (
                    <p className="mt-2.5 line-clamp-3 text-[11.5px] leading-[2] text-white/45">
                      {p.excerpt}
                    </p>
                  )}
                  <div className="mt-auto flex items-center gap-4 border-t border-white/[0.07] pt-3.5 text-[10.5px] text-white/40">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-gold-300" />
                      {formatDate(p.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gold-300" />
                      {toFa(p.readTime)} {txt.readTimeSuffix}
                    </span>
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
