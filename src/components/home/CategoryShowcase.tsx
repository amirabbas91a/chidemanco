import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { toFa } from "@/lib/utils";
import type { NavCategory } from "@/lib/types";
import type { TextMap } from "@/lib/content";

export function CategoryShowcase({
  categories,
  txt,
}: {
  categories: NavCategory[];
  txt: TextMap;
}) {
  if (categories.length === 0) return null;

  return (
    <section className="section-py relative">
      <div className="container-luxe">
        <SectionHeading
          eyebrow={txt.eyebrow}
          title={txt.title}
          highlight={txt.highlight}
          description={txt.description}
        />

        <RevealGroup className="mt-8 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((cat) => (
            <RevealItem key={cat.id}>
              <Link
                href={`/products/c/${cat.slug}`}
                className="group glass glow-border relative flex h-full flex-col overflow-hidden rounded-[1.85rem] transition-all duration-700 ease-luxe hover:-translate-y-2 hover:shadow-glass-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
                  <SmartImage
                    src={cat.image}
                    alt={cat.name}
                    sizes="(max-width: 768px) 92vw, 24vw"
                    className="transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.1]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
                  <span className="absolute bottom-4 right-4 left-4 flex items-end justify-between gap-3">
                    <span>
                      <span className="block text-[15px] font-black text-white">{cat.name}</span>
                      {txt.subSuffix && (
                        <span className="mt-1 block text-[10px] text-white/50">
                          {toFa(cat.children.length)} {txt.subSuffix}
                        </span>
                      )}
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all duration-500 group-hover:border-gold-400/60 group-hover:bg-gold-400/20 group-hover:text-gold-100">
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  {cat.description && (
                    <p className="line-clamp-2 text-[11.5px] leading-[1.95] text-white/45">
                      {cat.description}
                    </p>
                  )}
                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {cat.children.slice(0, 4).map((c) => (
                      <li
                        key={c.id}
                        className="rounded-lg border border-white/[0.07] bg-white/[0.035] px-2 py-1 text-[10px] text-white/55"
                      >
                        {c.name}
                      </li>
                    ))}
                    {cat.children.length > 4 && (
                      <li className="rounded-lg border border-gold-400/25 bg-gold-400/10 px-2 py-1 text-[10px] text-gold-200">
                        + {toFa(cat.children.length - 4)} {txt.moreSuffix}
                      </li>
                    )}
                  </ul>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
