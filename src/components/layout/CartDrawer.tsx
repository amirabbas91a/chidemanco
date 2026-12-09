"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowLeft } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatPrice, toFa } from "@/lib/utils";

export function CartDrawer() {
  const { items, subtotal, count, openDrawer, setOpenDrawer, update, remove, loading } = useCart();

  return (
    <AnimatePresence>
      {openDrawer && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenDrawer(false)}
            className="fixed inset-0 z-[160] bg-ink-950/70 backdrop-blur-md"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 left-0 z-[170] flex w-[min(92vw,26rem)] flex-col border-l border-white/10 bg-ink-900/85 backdrop-blur-3xl"
          >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_60%_at_0%_0%,rgba(51,134,252,0.16),transparent_60%)]" />

            <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-[18px] w-[18px] text-gold-300" />
                <h2 className="text-sm font-bold text-white">سبد خرید</h2>
                <span className="badge">{toFa(count)} کالا</span>
              </div>
              <button
                onClick={() => setOpenDrawer(false)}
                aria-label="بستن سبد خرید"
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-white/70 transition hover:border-rose-400/40 hover:text-rose-200"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 no-scrollbar">
              {items.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <span className="grid h-20 w-20 place-items-center rounded-3xl border border-white/10 bg-white/[0.04]">
                    <ShoppingBag className="h-8 w-8 text-white/25" strokeWidth={1.4} />
                  </span>
                  <p className="text-sm text-white/50">سبد خرید شما خالی است</p>
                  <Link href="/shop" onClick={() => setOpenDrawer(false)} className="btn-glass btn-sm">
                    مشاهده فروشگاه آنلاین
                  </Link>
                </div>
              )}

              {items.map((line) => (
                <motion.div
                  key={line.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className="glass flex gap-3 rounded-2xl p-3"
                >
                  <Link
                    href={`/shop/${line.slug}`}
                    onClick={() => setOpenDrawer(false)}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10"
                  >
                    <SmartImage src={line.image} alt={line.name} />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={`/shop/${line.slug}`}
                      onClick={() => setOpenDrawer(false)}
                      className="line-clamp-2 text-[12px] font-bold leading-6 text-white hover:text-gold-200"
                    >
                      {line.name}
                    </Link>
                    <span className="mt-1 text-[11px] text-gold-300">
                      {line.price > 0 ? `${formatPrice(line.price)} تومان` : "تماس بگیرید"}
                    </span>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
                        <button
                          disabled={loading || line.quantity >= line.stock}
                          onClick={() => update(line.id, line.quantity + 1)}
                          aria-label="افزودن"
                          className="grid h-6 w-6 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-[12px] font-bold text-white">
                          {toFa(line.quantity)}
                        </span>
                        <button
                          disabled={loading || line.quantity <= 1}
                          onClick={() => update(line.id, line.quantity - 1)}
                          aria-label="کاهش"
                          className="grid h-6 w-6 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(line.id)}
                        aria-label="حذف از سبد"
                        className="grid h-7 w-7 place-items-center rounded-lg text-white/35 transition hover:bg-rose-500/15 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-white/10 px-5 py-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-white/55">جمع کل</span>
                  <span className="font-black text-gold-200">{formatPrice(subtotal)} تومان</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setOpenDrawer(false)}
                  className="btn-primary w-full"
                >
                  ادامه فرآیند خرید
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setOpenDrawer(false)}
                  className="mt-2 block text-center text-[11px] text-white/45 hover:text-white"
                >
                  مشاهده و ویرایش سبد خرید
                </Link>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
