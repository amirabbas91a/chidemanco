"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartImage } from "@/components/ui/SmartImage";
import { toEmbedUrl } from "@/lib/embed";

export type VideoItem = {
  id: string;
  title: string;
  description?: string | null;
  url: string;
  thumbnail?: string | null;
  duration?: string | null;
};

export function VideoGallery({ videos }: { videos: VideoItem[] }) {
  const [active, setActive] = useState<VideoItem | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const embed = active ? toEmbedUrl(active.url) : null;

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="group h-full overflow-hidden">
              <button
                type="button"
                onClick={() => setActive(v)}
                className="block w-full text-right"
                aria-label={`پخش ویدیو ${v.title}`}
              >
                <span className="relative block aspect-video overflow-hidden">
                  <SmartImage
                    src={v.thumbnail}
                    alt={v.title}
                    className="transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.07]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/25 to-transparent" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-gold-300/60 group-hover:bg-gold-400/25 group-hover:text-gold-100">
                      <Play className="h-5 w-5 translate-x-[-1px]" fill="currentColor" />
                    </span>
                  </span>
                  {v.duration && (
                    <span className="absolute bottom-3 left-3 rounded-lg border border-white/15 bg-ink-950/70 px-2 py-1 text-[10px] text-white/80 backdrop-blur-md">
                      {v.duration}
                    </span>
                  )}
                </span>

                <span className="block p-5">
                  <span className="block text-[13.5px] font-bold leading-[1.9] text-white transition-colors group-hover:text-gold-200">
                    {v.title}
                  </span>
                  {v.description && (
                    <span className="mt-2 block text-[11.5px] leading-[2] text-white/45">
                      {v.description}
                    </span>
                  )}
                </span>
              </button>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && embed && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="بستن"
              onClick={() => setActive(null)}
              className="absolute inset-0 bg-ink-950/85 backdrop-blur-xl"
            />
            <motion.div
              className="glass-strong relative w-full max-w-4xl overflow-hidden rounded-[1.6rem]"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                <h2 className="text-[13px] font-bold text-white">{active.title}</h2>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-white/60 transition hover:border-gold-400/40 hover:text-gold-200"
                  aria-label="بستن ویدیو"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                {embed.kind === "video" ? (
                  <video src={embed.src} controls autoPlay className="h-full w-full" />
                ) : (
                  <iframe
                    src={embed.src}
                    title={active.title}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
