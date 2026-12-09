"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Search, X, Phone } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatPrice } from "@/lib/utils";
import type { ProductCardData } from "@/lib/types";
import type { TextMap } from "@/lib/content";

export function SearchDialog({
  open,
  onClose,
  txt,
}: {
  open: boolean;
  onClose: () => void;
  txt: TextMap;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
    else { setQuery(""); setResults([]); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const q = query.trim();
    if (q.length < 2) { setResults([]); return; }
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { cache: "no-store" });
        const data = await res.json();
        setResults(Array.isArray(data?.products) ? data.products : []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 320);
    return () => clearTimeout(timer);
  }, [query, open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[180] bg-ink-950/75 backdrop-blur-lg"
          />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[12vh] z-[190] mx-auto w-[min(92vw,44rem)]"
          >
            <div className="glass-strong glow-border overflow-hidden rounded-[1.75rem]">
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <Search className="h-5 w-5 shrink-0 text-gold-300" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={txt.placeholder}
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                />
                {loading && <Loader2 className="h-4 w-4 animate-spin text-white/40" />}
                <button
                  onClick={onClose}
                  aria-label={txt.close || "بستن"}
                  className="grid h-8 w-8 place-items-center rounded-lg text-white/45 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[52vh] overflow-y-auto p-3 no-scrollbar">
                {query.trim().length < 2 && txt.hint && (
                  <p className="px-3 py-8 text-center text-xs text-white/35">{txt.hint}</p>
                )}
                {query.trim().length >= 2 && !loading && results.length === 0 && txt.empty && (
                  <p className="px-3 py-8 text-center text-xs text-white/35">{txt.empty}</p>
                )}
                <ul className="space-y-1.5">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={p.type === "SHOP" ? `/shop/${p.slug}` : `/products/${p.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition-all duration-400 hover:border-white/10 hover:bg-white/[0.06]"
                      >
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10">
                          <SmartImage src={p.image} alt={p.name} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-bold text-white">{p.name}</span>
                          <span className="mt-0.5 block text-[10px] text-white/40">
                            {p.categoryName ?? "محصولات"}
                          </span>
                        </span>
                        <span className="shrink-0 text-[11px] font-bold text-gold-300">
                          {p.type === "SHOP" && p.price && p.price > 0 ? (
                            `${formatPrice(p.price)} تومان`
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <Phone className="h-3 w-3" /> تماس بگیرید
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
