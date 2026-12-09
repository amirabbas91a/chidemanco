import type { Metadata } from "next";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { TrackForm } from "@/components/cart/TrackForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t("page.track.title") || undefined,
    description: t("page.track.description") || undefined,
    alternates: { canonical: "/track" },
  };
}

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ number?: string }>;
}) {
  const [sp, t] = await Promise.all([searchParams, getT()]);
  const txt = pick(t, "page.track.");

  return (
    <>
      <PageHero
        eyebrow={txt.eyebrow}
        title={txt.title}
        description={txt.description}
        crumbs={[{ title: txt.crumb }]}
      />

      <section className="pb-16">
        <div className="container-luxe max-w-4xl">
          <TrackForm initialNumber={sp.number ?? ""} />
        </div>
      </section>
    </>
  );
}
