import type { Metadata } from "next";
import { PlayCircle } from "lucide-react";
import { getVideos } from "@/lib/fetchers";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { VideoGallery } from "@/components/media/VideoGallery";
import { CtaSection } from "@/components/home/Testimonials";
import { toFa } from "@/lib/utils";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.videos.title");
  const highlight = t("page.videos.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.videos.description") || undefined,
    alternates: { canonical: "/videos" },
  };
}

export default async function VideosPage() {
  const [videos, t, site] = await Promise.all([getVideos(), getT(), getSiteInfo()]);
  const txt = pick(t, "page.videos.");
  const hasEmptyText = Boolean(txt.emptyTitle || txt.emptyDesc || site.phoneHref);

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
          {videos.length === 0 ? (
            hasEmptyText && (
              <GlassCard className="px-6 py-16 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/35">
                  <PlayCircle className="h-6 w-6" strokeWidth={1.5} />
                </span>
                {txt.emptyTitle && (
                  <h2 className="mt-4 text-base font-black text-white">{txt.emptyTitle}</h2>
                )}
                {txt.emptyDesc && (
                  <p className="mx-auto mt-3 max-w-lg text-[12px] leading-[2.1] text-white/45">
                    {txt.emptyDesc}
                  </p>
                )}
                {site.phoneHref && (
                  <a href={site.phoneHref} className="btn-primary mt-6 inline-flex">
                    <span dir="ltr">{site.phoneFa}</span>
                  </a>
                )}
              </GlassCard>
            )
          ) : (
            <>
              {txt.countSuffix && (
                <p className="mb-6 text-[11.5px] text-white/40">
                  {toFa(videos.length)} {txt.countSuffix}
                </p>
              )}
              <VideoGallery
                videos={videos.map((v) => ({
                  id: v.id,
                  title: v.title,
                  description: v.description,
                  url: v.url,
                  thumbnail: v.thumbnail,
                  duration: v.duration,
                }))}
              />
            </>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
