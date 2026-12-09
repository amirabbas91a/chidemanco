"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn, toFa } from "@/lib/utils";

export type GalleryImage = { id: string; url: string; alt: string | null };

export function ProductGallery({
  images,
  name,
  badge,
}: {
  images: GalleryImage[];
  name: string;
  badge?: string;
}) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const list = images.length > 0 ? images : [{ id: "empty", url: "", alt: name }];
  const current = list[Math.min(index, list.length - 1)];

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + list.length) % list.length);

  return (
    <>
      <div className="space-y-3">
        <div className="glass-strong glow-border liquid-sheen relative overflow-hidden rounded-[2rem] p-2.5">
          <div className="relative aspect-square overflow-hidden rounded-[1.6rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0"
              >
                <SmartImage src={current.url} alt={current.alt || name} priority sizes="(max-width: 1024px) 92vw, 45vw" />
              </motion.div>
            </AnimatePresence>

            {badge && (
              <span className="absolute right-4 top-4 badge-gold z-10">{badge}</span>
            )}

            <button
              onClick={() => setZoom(true)}
              aria-label="بزرگ‌نمایی تصویر"
              className="absolute left-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-ink-950/45 text-white/80 backdrop-blur-xl transition hover:border-gold-400/50 hover:text-gold-200"
            >
              <Expand className="h-4 w-4" />
            </button>

            {list.length > 1 && (
              <>
                <button
                  onClick={() => go(-1)}
                  aria-label="تصویر بعدی"
                  className="absolute left-4 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-xl border border-white/15 bg-ink-950/45 text-white/80 backdrop-blur-xl transition hover:border-gold-400/50 hover:text-gold-200"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="تصویر قبلی"
                  className="absolute right-4 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-xl border border-white/15 bg-ink-950/45 text-white/80 backdrop-blur-xl transition hover:border-gold-400/50 hover:text-gold-200"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <span className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/15 bg-ink-950/55 px-3 py-1 text-[10px] text-white/70 backdrop-blur-xl">
                  {toFa(index + 1)} / {toFa(list.length)}
                </span>
              </>
            )}
          </div>
        </div>

        {list.length > 1 && (
          <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {list.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setIndex(i)}
                aria-label={`تصویر ${toFa(i + 1)}`}
                className={cn(
                  "relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border transition-all duration-500",
                  i === index
                    ? "border-gold-400/70 shadow-glow"
                    : "border-white/10 opacity-60 hover:opacity-100"
                )}
              >
                <SmartImage src={img.url} alt={img.alt || name} />
              </button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-xl"
          >
            <button
              aria-label="بستن"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white/80"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-white/[0.12]"
            >
              <SmartImage src={current.url} alt={current.alt || name} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
