import type { Metadata } from "next";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

export const revalidate = 600;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t("legal.privacy.title") || undefined,
    alternates: { canonical: "/privacy" },
  };
}

/** صفحه حریم خصوصی — متن کامل از گروه «صفحات قانونی» در پنل مدیریت */
export default async function PrivacyPage() {
  const txt = pick(await getT(), "legal.privacy.");

  if (!txt.title && !txt.body) return null;

  return (
    <>
      <PageHero eyebrow={txt.eyebrow} title={txt.title} crumbs={[{ title: txt.title }]} />

      <section className="pb-16">
        <div className="container-luxe max-w-4xl">
          <Reveal>
            <GlassCard className="p-6 md:p-8">
              <div
                className="rich-content text-[13px] leading-[2.2] text-white/60"
                dangerouslySetInnerHTML={{
                  __html: txt.body.replace(/\n+/g, "<br/><br/>"),
                }}
              />
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}
