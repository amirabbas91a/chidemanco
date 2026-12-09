"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, LayoutGrid, Phone, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { toFa } from "@/lib/utils";
import type { NavCategory } from "@/lib/types";
import type { TextMap } from "@/lib/content";

export function MegaMenu({
  open,
  categories,
  basePath = "/products",
  onNavigate,
  txt,
  phoneHref,
  phoneFa,
}: {
  open: boolean;
  categories: NavCategory[];
  basePath?: string;
  onNavigate: () => void;
  txt: TextMap;
  phoneHref: string;
  phoneFa?: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-0 top-[calc(100%+0.9rem)] z-50 w-[min(94vw,66rem)]"
        >
          <div className="glass-strong glow-border liquid-sheen overflow-hidden rounded-[2rem] p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <LayoutGrid className="h-4 w-4 text-gold-300" />
                {txt.title && <span className="text-sm font-bold text-white">{txt.title}</span>}
                <span className="badge">
                  {toFa(categories.length)} {txt.groupsSuffix}
                </span>
              </div>
              {txt.viewAll && (
                <Link
                  href={basePath}
                  onClick={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-gold-300 hover:text-gold-200"
                >
                  {txt.viewAll}
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                </Link>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {categories.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group/col rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-500 hover:border-gold-400/30 hover:bg-white/[0.05]"
                >
                  <Link
                    href={`${basePath}/c/${cat.slug}`}
                    onClick={onNavigate}
                    className="mb-3 flex items-center gap-3"
                  >
                    <span className="relative h-11 w-11 overflow-hidden rounded-xl border border-white/10">
                      <SmartImage src={cat.image} alt={cat.name} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[13px] font-bold text-white transition-colors group-hover/col:text-gold-200">
                        {cat.name}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-white/40">
                        {toFa(cat.children.length)} {txt.subSuffix}
                      </span>
                    </span>
                  </Link>

                  <ul className="space-y-0.5">
                    {cat.children.map((child) => (
                      <li key={child.id}>
                        <Link
                          href={`${basePath}/c/${child.slug}`}
                          onClick={onNavigate}
                          className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-white/55 transition-all duration-300 hover:bg-white/[0.07] hover:pr-3 hover:text-white"
                        >
                          <span className="h-1 w-1 shrink-0 rounded-full bg-gold-400/70" />
                          {child.name}
                        </Link>
                      </li>
                    ))}
                    {cat.children.length === 0 && txt.soon && (
                      <li className="px-2 py-1.5 text-[11px] text-white/30">{txt.soon}</li>
                    )}
                  </ul>
                </motion.div>
              ))}
            </div>

            {(txt.cta || phoneHref) && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-400/20 bg-gold-400/[0.06] px-5 py-3.5">
                {txt.cta && (
                  <p className="flex items-center gap-2 text-xs text-gold-100/90">
                    <Sparkles className="h-4 w-4 text-gold-300" />
                    {txt.cta}
                  </p>
                )}
                {phoneHref && (
                  <a href={phoneHref} className="btn-primary btn-sm">
                    <Phone className="h-3.5 w-3.5" />
                    {phoneFa}
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
