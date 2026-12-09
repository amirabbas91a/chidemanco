import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { resolveIcon } from "@/lib/icons";
import { toFa } from "@/lib/utils";
import type { TextMap } from "@/lib/content";

export function ProcessSection({ txt }: { txt: TextMap }) {
  const steps = [1, 2, 3, 4, 5]
    .map((n) => ({
      icon: txt[`step${n}.icon`] ?? "",
      title: txt[`step${n}.title`] ?? "",
      desc: txt[`step${n}.desc`] ?? "",
    }))
    .filter((s) => s.title.trim().length > 0);

  const hasHeading = Boolean(txt.eyebrow || txt.title || txt.highlight || txt.description);
  if (steps.length === 0 && !hasHeading) return null;

  return (
    <section className="section-py relative">
      <div className="container-luxe">
        <SectionHeading
          eyebrow={txt.eyebrow}
          title={txt.title}
          highlight={txt.highlight}
          description={txt.description}
        />

        {steps.length > 0 && (
          <RevealGroup className="mt-8 grid gap-3 sm:mt-14 sm:gap-4 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => {
              const Icon = resolveIcon(s.icon);
              return (
                <RevealItem key={s.title} className="h-full">
                  <GlassCard className="h-full p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-400/25 bg-gold-400/[0.08] text-gold-300">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span className="text-3xl font-black text-white/[0.07]">{toFa(i + 1)}</span>
                    </div>
                    <h3 className="text-[13.5px] font-bold text-white">{s.title}</h3>
                    {s.desc && (
                      <p className="mt-2 text-[11.5px] leading-[2] text-white/45">{s.desc}</p>
                    )}
                  </GlassCard>
                </RevealItem>
              );
            })}
          </RevealGroup>
        )}

        {txt.cta && (
          <Reveal className="mt-10 flex justify-center" delay={0.2}>
            <Link href="/services" className="btn-glass">
              {txt.cta}
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
