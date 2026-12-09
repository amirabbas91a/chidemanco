import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartImage } from "@/components/ui/SmartImage";

export const dynamic = "force-static";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "مقالات مبلمان اداری | چیدمان",
    description:
      "مقالات مبلمان اداری چیدمان؛ راهنمای خرید پارتیشن اداری، میز مدیریت، صندلی اداری و دکوراسیون فضای کار در تهران.",
    alternates: { canonical: "/articles" },
  };
}

export default function ArticlesPage() {
  return (
    <>
      <PageHero
        eyebrow="مقالات"
        title="مقالات مبلمان اداری"
        description="هر روز یک مقاله‌ی تازه درباره‌ی مبلمان اداری؛ راهنمای خرید، مقایسه و نکات کاربردی برای فضای کار شما."
        crumbs={[{ title: "مقالات" }]}
      />
      <section className="pb-14">
        <div className="container-luxe">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ARTICLES.map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} className="group">
                <GlassCard className="h-full overflow-hidden p-0">
                  {a.cover && (
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <SmartImage src={a.cover} alt={a.title} />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="text-[11px] text-gold-300">{a.category}</p>
                    <h2 className="mt-2 text-[14px] font-black leading-[1.9] text-white group-hover:text-gold-200">
                      {a.title}
                    </h2>
                    <p className="mt-2 text-[12px] leading-[2] text-white/55">{a.excerpt}</p>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
