"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2, Minus, Plus, ShoppingCart, Zap } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { formatPrice, toFa } from "@/lib/utils";

export function AddToCartBox({
  productId,
  price,
  oldPrice,
  stock,
  unit,
}: {
  productId: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  unit: string;
}) {
  const { add, loading } = useCart();
  const [qty, setQty] = useState(1);
  const max = Math.max(1, stock);
  const discount =
    oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  return (
    <div className="glass-strong glow-border liquid-sheen relative overflow-hidden rounded-[1.75rem] p-5">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_100%_at_50%_0%,rgba(224,170,67,0.13),transparent_65%)]" />

      {discount > 0 && (
        <span className="badge !border-rose-400/35 !bg-rose-500/15 !text-rose-200">
          {toFa(discount)}٪ تخفیف ویژه
        </span>
      )}

      <div className="mt-3 flex items-end gap-3">
        <div className="flex flex-col">
          {oldPrice && oldPrice > price && (
            <span className="text-[12px] text-white/30 line-through">{formatPrice(oldPrice)}</span>
          )}
          <span className="text-3xl font-black text-gradient-gold">{formatPrice(price)}</span>
        </div>
        <span className="pb-1.5 text-[12px] text-white/45">تومان</span>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
        <span className="text-[11.5px] text-white/50">تعداد ({unit})</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setQty((q) => Math.min(max, q + 1))}
            disabled={qty >= max}
            aria-label="افزایش تعداد"
            className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-white/75 transition hover:border-gold-400/45 hover:text-gold-200 disabled:opacity-30"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <span className="w-8 text-center text-[14px] font-black text-white">{toFa(qty)}</span>
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="کاهش تعداد"
            className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-white/75 transition hover:border-gold-400/45 hover:text-gold-200 disabled:opacity-30"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="mt-2.5 text-[11px] text-white/40">
        جمع این ردیف:{" "}
        <span className="font-bold text-gold-200">{formatPrice(price * qty)} تومان</span>
      </p>

      <div className="mt-5 space-y-2.5">
        <button
          onClick={() => add(productId, qty)}
          disabled={loading || stock <= 0}
          className="btn-primary w-full"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingCart className="h-4 w-4" />}
          افزودن به سبد خرید
        </button>
        <Link href="/checkout" className="btn-glass w-full">
          <Zap className="h-4 w-4 text-gold-300" />
          تسویه حساب سریع
        </Link>
      </div>

      <p className="mt-4 border-t border-white/[0.07] pt-3.5 text-[10.5px] leading-[1.9] text-white/35">
        موجودی انبار: {toFa(stock)} {unit} — ارسال به سراسر کشور با باربری معتبر و امکان پرداخت
        در محل برای مشتریان تهران.
      </p>
    </div>
  );
}
