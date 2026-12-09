import Link from "next/link";
import { ArrowLeft, MapPin, Ruler } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { toFa } from "@/lib/utils";
import type { TextMap } from "@/lib/content";

export type ProjectCardData = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover: string | null;
  location: string | null;
  area: string | null;
  year: string | null;
};

export function ProjectsPreview({
  projects,
  txt,
}: {
  projects: ProjectCardData[];
  txt: TextMap;
}) {
  if (projects.length === 0) return null;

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
              <Link href="/projects" className="btn-glass whitespace-nowrap">
                {txt.cta}
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Reveal>
          )}
        </div>

        <RevealGroup className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <RevealItem key={p.id}>
              <Link
                href={`/projects/${p.slug}`}
                className="group glass glow-border relative block overflow-hidden rounded-[1.85rem] transition-all duration-700 ease-luxe hover:-translate-y-2"
              >
                <div className="relative aspect-[4/3.1] overflow-hidden">
                  <SmartImage
                    src={p.cover}
                    alt={p.title}
                    sizes="(max-width: 768px) 92vw, 32vw"
                    className="transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.09]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                  {p.year && (
                    <span className="absolute right-4 top-4 badge">{toFa(p.year)}</span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="line-clamp-1 text-[14px] font-bold text-white transition-colors group-hover:text-gold-200">
                    {p.title}
                  </h3>
                  {p.excerpt && (
                    <p className="mt-2 line-clamp-2 text-[11.5px] leading-[2] text-white/45">
                      {p.excerpt}
                    </p>
                  )}
                  <div className="mt-4 flex items-center gap-4 border-t border-white/[0.07] pt-3.5 text-[10.5px] text-white/45">
                    {p.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-gold-300" /> {p.location}
                      </span>
                    )}
                    {p.area && (
                      <span className="flex items-center gap-1.5">
                        <Ruler className="h-3.5 w-3.5 text-gold-300" /> {toFa(p.area)} {txt.areaUnit}
                      </span>
                    )}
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
