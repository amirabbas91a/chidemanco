import Link from "next/link";
import { ArrowLeft, Phone, Quote, Star } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteInfo, getT, pick } from "@/lib/content";

/** بخش نظر مشتریان — متن‌ها را خودش از پنل مدیریت می‌خواند */
export async function Testimonials() {
  const txt = pick(await getT(), "home.testimonials.");
  const items = [1, 2, 3]
    .map((n) => ({
      name: txt[`item${n}.name`] ?? "",
      role: txt[`item${n}.role`] ?? "",
      text: txt[`item${n}.text`] ?? "",
    }))
    .filter((x) => x.name.trim().length > 0);

  const hasHeading = Boolean(txt.eyebrow || txt.title || txt.highlight || txt.description);
  if (items.length === 0 && !hasHeading) return null;

  return (
    <section className="section-py relative">
      <div className="container-luxe">
        <SectionHeading
          eyebrow={txt.eyebrow}
          title={txt.title}
          highlight={txt.highlight}
          description={txt.description}
        />

        {items.length > 0 && (
          <RevealGroup className="mt-8 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
            {items.map((item) => (
              <RevealItem key={item.name} className="h-full">
                <GlassCard className="flex h-full flex-col p-6">
                  <Quote className="h-8 w-8 text-gold-400/35" />
                  {item.text && (
                    <p className="mt-4 flex-1 text-[12.5px] leading-[2.2] text-white/60">
                      {item.text}
                    </p>
                  )}
                  <div className="mt-5 flex items-center gap-1 border-t border-white/[0.07] pt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold-300 text-gold-300" />
                    ))}
                  </div>
                  <p className="mt-3 text-[12.5px] font-bold text-white">{item.name}</p>
                  {item.role && <p className="mt-1 text-[10.5px] text-white/40">{item.role}</p>}
                </GlassCard>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </section>
  );
}

/** بنر پایانی «مشاوره رایگان» — در همه صفحات استفاده می‌شود */
export async function CtaSection() {
  const [t, site] = await Promise.all([getT(), getSiteInfo()]);
  const txt = pick(t, "home.cta.");
  const { phoneHref, phoneFa, workHours } = site;

  const hasTitle = Boolean(txt.title || txt.highlight || txt.titleEnd);
  const hasActions = Boolean(phoneHref || txt.formLink);
  const hoursLine = [workHours ? `${txt.hoursPrefix} ${workHours}`.trim() : "", txt.note]
    .filter((s) => s && s.trim().length > 0)
    .join(" — ");

  if (!hasTitle && !hasActions && !txt.badge && !txt.description && !hoursLine) return null;

  return (
    <section className="relative pb-8 pt-6">
      <div className="container-luxe">
        <Reveal>
          <div className="glass-strong glow-border liquid-sheen relative overflow-hidden rounded-[2.25rem] px-6 py-12 text-center md:px-14 md:py-16">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(224,170,67,0.16),transparent_65%)]" />
            <div className="absolute -bottom-20 -left-16 -z-10 h-64 w-64 rounded-full bg-brand-500/15 blur-3xl" />

            {txt.badge && <span className="badge-gold">{txt.badge}</span>}

            {hasTitle && (
              <h2 className="mx-auto mt-6 max-w-2xl text-balance text-2xl font-black leading-[1.6] md:text-[2.1rem]">
                {txt.title}{" "}
                {txt.highlight && <span className="text-gradient-gold">{txt.highlight}</span>}{" "}
                {txt.titleEnd}
              </h2>
            )}

            {txt.description && (
              <p className="mx-auto mt-4 max-w-xl text-[13px] leading-[2.2] text-white/55">
                {txt.description}
              </p>
            )}

            {hasActions && (
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                {phoneHref && (
                  <a href={phoneHref} className="btn-primary btn-lg">
                    <Phone className="h-4 w-4" />
                    <span dir="ltr" className="font-black tracking-wide">
                      {phoneFa}
                    </span>
                  </a>
                )}
                {txt.formLink && (
                  <Link href="/contact" className="btn-glass btn-lg">
                    {txt.formLink}
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                )}
              </div>
            )}

            {hoursLine && <p className="mt-7 text-[11px] text-white/35">{hoursLine}</p>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
