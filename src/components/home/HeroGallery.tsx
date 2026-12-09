"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";

/** اسلایدهای پیش‌فرض بخش نخست صفحه اصلی */
export const HERO_SLIDES = [
  "/images/hero/hero-1.webp",
  "/images/hero/hero-2.webp",
  "/images/hero/hero-3.webp",
  "/images/hero/hero-4.webp",
  "/images/hero/hero-5.webp",
  "/images/hero/hero-6.webp",
];

const INTERVAL = 5000;

/**
 * گالری چرخشی داخل قاب شیشه‌ای بخش نخست.
 * با کلیک روی نقطه‌ها یا دکمه‌های کنار، اسلاید عوض می‌شود و
 * چرخش خودکار پس از هر تعامل کاربر از نو زمان‌بندی می‌شود.
 */
export function HeroGallery({
  slides = HERO_SLIDES,
  alt,
  prevLabel = "تصویر قبلی",
  nextLabel = "تصویر بعدی",
}: {
  slides?: string[];
  alt: string;
  prevLabel?: string;
  nextLabel?: string;
}) {
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const count = slides.length;

  const go = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (count < 2) return;
    timer.current = setTimeout(() => go(index + 1), INTERVAL);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, count, go]);

  if (count === 0) return null;

  return (
    <div className="group/gallery glass-strong glow-border liquid-sheen relative overflow-hidden rounded-[2.25rem] p-2.5">
      <div className="relative aspect-[4/3.35] overflow-hidden rounded-[1.85rem] bg-ink-900">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={slides[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <SmartImage
              src={slides[index]}
              alt={alt}
              priority={index === 0}
              sizes="(max-width: 1024px) 92vw, 46vw"
            />
          </motion.div>
        </AnimatePresence>

        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label={prevLabel}
              onClick={() => go(index - 1)}
              className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-950/65 text-white/80 opacity-0 transition-opacity duration-300 hover:border-gold-400/50 hover:text-gold-200 focus-visible:opacity-100 group-hover/gallery:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={nextLabel}
              onClick={() => go(index + 1)}
              className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-950/65 text-white/80 opacity-0 transition-opacity duration-300 hover:border-gold-400/50 hover:text-gold-200 focus-visible:opacity-100 group-hover/gallery:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-1.5">
              {slides.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  aria-label={`${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-7 bg-gradient-to-l from-gold-500 to-gold-300"
                      : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
