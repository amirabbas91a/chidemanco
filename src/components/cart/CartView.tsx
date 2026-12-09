"use client";

import Link from "next/link";
import { Loader2, Minus, Plus, ShoppingBag, Trash2, ArrowLeft, Phone } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useT } from "@/components/providers/ContentProvider";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartImage } from "@/components/ui/SmartImage";
import { telHrefClient } from "@/lib/phone";
import { formatPrice, toFa } from "@/lib/utils";

export function CartView() {
  const t = useT();
  const { items, subtotal, count, loading, ready, update, remove, clear } = useCart();
  const phoneHref = telHrefClient(t("contact.phone"));
  const unit = t("card.priceUnit");

  if (!ready) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-sm text-white/45">
        <Loader2 className="h-4 w-4 animate-spin" /> {t("cart.loading")}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <GlassCard className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/35">
          <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
        </span>
        {t("cart.emptyTitle") && (
          <h2 className="text-base font-black text-white">{t("cart.emptyTitle")}</h2>
        )}
        {t("cart.emptyDesc") && (
          <p className="max-w-md text-[12px] leading-[2.1] text-white/45">{t("cart.emptyDesc")}</p>
        )}
        {(t("cart.emptyShopCta") || phoneHref) && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
            {t("cart.emptyShopCta") && (
              <Link href="/shop" className="btn-primary">
                <ShoppingBag className="h-4 w-4" />
                {t("cart.emptyShopCta")}
              </Link>
            )}
            {phoneHref && (
              <a href={phoneHref} className="btn-glass">
                <Phone className="h-4 w-4 text-gold-300" />
                {t("contact.phoneFa")}
              </a>
            )}
          </div>
        )}
      </GlassCard>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-8">
        {items.map((line) => (
          <GlassCard key={line.id} className="flex items-center gap-4 p-4">
            <Link
              href={`/shop/${line.slug}`}
              className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/10"
            >
              <SmartImage src={line.image} alt={line.name} />
            </Link>

            <div className="min-w-0 flex-1">
              <Link
                href={`/shop/${line.slug}`}
                className="block truncate text-[13px] font-bold text-white transition hover:text-gold-200"
              >
                {line.name}
              </Link>
              <p className="mt-1 text-[11px] text-white/40">
                {t("cart.unitPricePrefix")}{" "}
                <span className="text-gold-200">{formatPrice(line.price)} {unit}</span>
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => update(line.id, line.quantity + 1)}
                  disabled={loading || line.quantity >= line.stock}
                  aria-label={t("cart.increaseAria")}
                  className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-white/70 transition hover:border-gold-400/45 hover:text-gold-200 disabled:opacity-30"
                >
                  <Plus className="h-3 w-3" />
                </button>
                <span className="w-7 text-center text-[13px] font-black text-white">
                  {toFa(line.quantity)}
                </span>
                <button
                  onClick={() => update(line.id, line.quantity - 1)}
                  disabled={loading}
                  aria-label={t("cart.decreaseAria")}
                  className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-white/70 transition hover:border-gold-400/45 hover:text-gold-200 disabled:opacity-30"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <button
                  onClick={() => remove(line.id)}
                  disabled={loading}
                  aria-label={t("cart.removeAria")}
                  className="mr-1 grid h-7 w-7 place-items-center rounded-lg border border-rose-400/25 bg-rose-500/10 text-rose-200 transition hover:bg-rose-500/20 disabled:opacity-30"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="shrink-0 text-left">
              <span className="block text-[10px] text-white/35">{t("cart.rowTotalLabel")}</span>
              <span className="mt-0.5 block text-[14px] font-black text-gradient-gold">
                {formatPrice(line.price * line.quantity)}
              </span>
              <span className="text-[10px] text-white/35">{unit}</span>
            </div>
          </GlassCard>
        ))}

        <button
          onClick={() => clear()}
          disabled={loading}
          className="text-[11px] text-white/35 transition hover:text-rose-200 disabled:opacity-40"
        >
          {t("cart.clearAll")}
        </button>
      </div>

      <div className="lg:col-span-4">
        <div className="glass-strong glow-border sticky top-28 rounded-[1.75rem] p-5">
          <h2 className="text-[14px] font-black text-white">{t("cart.summaryTitle")}</h2>

          <dl className="mt-4 space-y-2.5 text-[12px]">
            <div className="flex items-center justify-between text-white/50">
              <dt>{t("cart.itemsCountLabel")}</dt>
              <dd className="text-white/80">
                {toFa(count)} {t("cart.itemsCountSuffix")}
              </dd>
            </div>
            <div className="flex items-center justify-between text-white/50">
              <dt>{t("cart.subtotalLabel")}</dt>
              <dd className="text-white/80">{formatPrice(subtotal)} {unit}</dd>
            </div>
            {t("cart.shippingNote") && (
              <div className="flex items-center justify-between text-white/50">
                <dt>{t("cart.shippingLabel")}</dt>
                <dd className="text-emerald-200">{t("cart.shippingNote")}</dd>
              </div>
            )}
          </dl>

          <div className="mt-4 flex items-end justify-between border-t border-white/[0.07] pt-4">
            <span className="text-[12px] text-white/50">{t("cart.payableLabel")}</span>
            <span className="text-2xl font-black text-gradient-gold">
              {formatPrice(subtotal)}
              <span className="mr-1 text-[11px] font-normal text-white/45">{unit}</span>
            </span>
          </div>

          <Link href="/checkout" className="btn-primary mt-5 w-full">
            {t("cart.checkoutCta")}
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Link href="/shop" className="btn-glass mt-2.5 w-full">
            {t("cart.addMoreCta")}
          </Link>

          {t("cart.trustNote") && (
            <p className="mt-4 border-t border-white/[0.07] pt-3.5 text-[10.5px] leading-[1.9] text-white/35">
              {t("cart.trustNote")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
