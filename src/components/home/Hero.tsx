"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, PlayCircle, ShieldCheck, Sparkles } from "lucide-react";
import { HeroGallery, HERO_SLIDES } from "@/components/home/HeroGallery";
import { GlassOrbs } from "@/components/ui/Aurora";
import type { TextMap } from "@/lib/content";

export function Hero({
  title,
  subtitle,
  description,
  image,
  txt,
  phoneHref,
  phoneFa,
}: {
  title: string;
  subtitle: string;
  description: string;
  image?: string | null;
  txt: TextMap;
  phoneHref?: string;
  phoneFa?: string;
}) {
  const stats = [1, 2, 3]
    .map((n) => ({ value: txt[`stat${n}Value`] ?? "", label: txt[`stat${n}Label`] ?? "" }))
    .filter((s) => s.value.trim() || s.label.trim());

  const hasStatsRow = stats.length > 0 || Boolean(txt.warranty);
  const hasCard = Boolean(txt.cardEyebrow || txt.cardTitle || txt.cardNote);
  const hasHeading = Boolean(title.trim() || subtitle.trim());
  const hasActions = Boolean(txt.cta1 || phoneHref || txt.cta2);

  // اگر مدیر تصویری در پنل ثبت کرده باشد، همان اول اسلایدها می‌آید
  const slides = image?.trim()
    ? [image.trim(), ...HERO_SLIDES.filter((s) => s !== image.trim())]
    : HERO_SLIDES;

  return (
    <section className="relative overflow-hidden pb-10 pt-4 sm:pb-16 sm:pt-6 md:pb-24 md:pt-10">
      <GlassOrbs />

      <div className="container-luxe">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* متن */}
          <div className="lg:col-span-6">
            {txt.badge && (
              <div>
                <span className="badge-gold">
                  <Sparkles className="h-3.5 w-3.5" />
                  {txt.badge}
                </span>
              </div>
            )}

            {hasHeading && (
              <h1 className="mt-5 text-balance text-[1.75rem] font-black leading-[1.5] sm:mt-6 sm:text-5xl sm:leading-[1.42] lg:text-[3.4rem] lg:leading-[1.35]">
                {title}
                {title && subtitle && <br />}
                {subtitle && <span className="text-gradient-gold">{subtitle}</span>}
              </h1>
            )}

            {description && (
              <p className="mt-4 max-w-xl text-[13px] leading-[2.15] text-white/55 sm:mt-6 sm:text-[13.5px] sm:leading-[2.3] md:text-[15px]">
                {description}
              </p>
            )}

            {hasActions && (
              <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-9 sm:gap-3">
                {txt.cta1 && (
                  <Link href="/products" className="btn-primary btn-lg">
                    {txt.cta1}
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                )}
                {phoneHref && (
                  <a href={phoneHref} className="btn-glass btn-lg">
                    <Phone className="h-4 w-4 text-gold-300" />
                    <span dir="ltr" className="font-black tracking-wide">
                      {phoneFa}
                    </span>
                  </a>
                )}
                {txt.cta2 && (
                  <Link
                    href="/videos"
                    className="group flex items-center gap-2 px-2 text-[13px] text-white/60 hover:text-white"
                  >
                    <PlayCircle className="h-5 w-5 text-gold-300 transition-transform duration-300 group-hover:scale-110" />
                    {txt.cta2}
                  </Link>
                )}
              </div>
            )}

            {hasStatsRow && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/[0.07] pt-6 sm:mt-10 sm:gap-x-8 sm:pt-7">
                {stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-xl font-black text-gradient-gold sm:text-2xl">{s.value}</p>
                    {s.label && <p className="mt-1 text-[11px] text-white/45">{s.label}</p>}
                  </div>
                ))}
                {txt.warranty && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.07] px-3.5 py-2.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-300" />
                    <span className="text-[11px] text-emerald-100/85">{txt.warranty}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* گالری شیشه‌ای */}
          <div className="relative lg:col-span-6">
            <HeroGallery
              slides={slides}
              alt={txt.imageAlt || title || "تصویر"}
              prevLabel={txt.galleryPrev}
              nextLabel={txt.galleryNext}
            />

            {/* کارت شیشه‌ای شناور */}
            {hasCard && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="glass-strong glow-border absolute -bottom-6 right-4 hidden w-60 rounded-3xl p-4 sm:block lg:-right-8"
              >
                {txt.cardEyebrow && <p className="text-[11px] text-white/50">{txt.cardEyebrow}</p>}
                {txt.cardTitle && (
                  <p className="mt-1.5 text-[13px] font-bold text-white">{txt.cardTitle}</p>
                )}
                <div className="mt-3 flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="h-1.5 flex-1 rounded-full bg-gradient-to-l from-gold-500 to-gold-300"
                      style={{ opacity: 1 - i * 0.14 }}
                    />
                  ))}
                </div>
                {txt.cardNote && <p className="mt-2.5 text-[10px] text-white/40">{txt.cardNote}</p>}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
