"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle, Phone, Plus, X } from "lucide-react";
import type { TextMap } from "@/lib/content";

export function FloatingActions({
  whatsapp,
  phoneHref,
  phoneFa,
  txt,
}: {
  whatsapp?: string;
  phoneHref?: string;
  phoneFa?: string;
  txt: TextMap;
}) {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hasContact = Boolean(whatsapp || phoneHref);

  return (
    <div className="fixed bottom-5 left-5 z-[100] flex flex-col items-center gap-2.5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={txt.top || "بازگشت به بالا"}
            className="glass grid h-11 w-11 place-items-center rounded-2xl text-white/70 transition-all duration-400 hover:text-gold-200"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {hasContact && (
        <>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-2.5"
              >
                {whatsapp && (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="واتساپ"
                    className="grid h-12 w-12 place-items-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-200 backdrop-blur-xl transition-all duration-400 hover:-translate-y-0.5 hover:bg-emerald-500/25"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>
                )}
                {phoneHref && (
                  <a
                    href={phoneHref}
                    aria-label={phoneFa ? `تماس با ${phoneFa}` : "تماس تلفنی"}
                    className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-400/35 bg-gold-400/15 text-gold-200 backdrop-blur-xl transition-all duration-400 hover:-translate-y-0.5 hover:bg-gold-400/25"
                  >
                    <Phone className="h-5 w-5" />
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={(open ? txt.close : txt.open) || "راه‌های تماس"}
            className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 text-ink-950 shadow-glow transition-transform duration-500 hover:scale-105"
          >
            <span className="absolute inset-0 animate-ping rounded-2xl bg-gold-400/25" />
            {open ? <X className="relative h-5 w-5" /> : <Plus className="relative h-6 w-6" />}
          </button>
        </>
      )}
    </div>
  );
}
