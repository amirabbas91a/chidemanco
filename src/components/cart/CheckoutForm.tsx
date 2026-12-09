"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertCircle, ArrowLeft, Banknote, CreditCard, Loader2, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useT } from "@/components/providers/ContentProvider";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartImage } from "@/components/ui/SmartImage";
import { PAYMENT_LABELS, PROVINCES } from "@/lib/site";
import { formatPrice, toFa } from "@/lib/utils";

type Field =
  | "fullName" | "phone" | "email" | "province" | "city" | "postalCode" | "address" | "note";

export function CheckoutForm({ defaults }: { defaults: { fullName: string; phone: string; email: string } }) {
  const t = useT();
  const { items, subtotal, count, ready, refresh } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const unit = t("card.priceUnit");

  const [form, setForm] = useState<Record<Field, string>>({
    fullName: defaults.fullName,
    phone: defaults.phone,
    email: defaults.email,
    province: "تهران",
    city: "",
    postalCode: "",
    address: "",
    note: "",
  });
  const [payment, setPayment] = useState<string>("TRANSFER");
  const [error, setError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const set = (key: Field, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const payments = [
    { value: "TRANSFER", Icon: Banknote, desc: t("checkout.paymentTransferDesc") },
    { value: "CASH_ON_DELIVERY", Icon: Truck, desc: t("checkout.paymentCodDesc") },
    { value: "ONLINE", Icon: CreditCard, desc: t("checkout.paymentOnlineDesc") },
  ].filter((p) => p.desc.trim().length > 0);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setErrorField(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, payment }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error ?? t("checkout.error"));
        setErrorField(data?.field ?? null);
        return;
      }
      toast(t("checkout.toastSuccess"), "success");
      await refresh();
      router.push(`/track?number=${encodeURIComponent(data.order.number)}`);
    } catch {
      setError(t("auth.networkError"));
    } finally {
      setSubmitting(false);
    }
  }

  if (ready && items.length === 0) {
    return (
      <GlassCard className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/35">
          <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
        </span>
        {t("checkout.needItemsTitle") && (
          <h2 className="text-base font-black text-white">{t("checkout.needItemsTitle")}</h2>
        )}
        {t("checkout.needItemsCta") && (
          <Link href="/shop" className="btn-primary mt-1">
            {t("checkout.needItemsCta")}
          </Link>
        )}
      </GlassCard>
    );
  }

  const err = (field: Field) =>
    errorField === field ? <p className="field-error"><AlertCircle className="h-3 w-3" />{error}</p> : null;

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <GlassCard className="p-5 md:p-6">
          <h2 className="mb-5 flex items-center gap-2.5 text-[14px] font-bold text-white">
            <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
            {t("checkout.recipientTitle")}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="fullName">{t("checkout.fullNameLabel")}</label>
              <input
                id="fullName" className="field" value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                placeholder={t("checkout.fullNamePlaceholder")} autoComplete="name" required
              />
              {err("fullName")}
            </div>
            <div>
              <label className="field-label" htmlFor="phone">{t("checkout.phoneLabel")}</label>
              <input
                id="phone" className="field" value={form.phone} inputMode="tel"
                onChange={(e) => set("phone", e.target.value)}
                placeholder={t("checkout.phonePlaceholder")} autoComplete="tel" required
              />
              {err("phone")}
            </div>
            <div>
              <label className="field-label" htmlFor="email">{t("checkout.emailLabel")}</label>
              <input
                id="email" type="email" className="field" value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder={t("checkout.emailPlaceholder")} autoComplete="email"
              />
              {err("email")}
            </div>
            <div>
              <label className="field-label" htmlFor="postalCode">{t("checkout.postalCodeLabel")}</label>
              <input
                id="postalCode" className="field" value={form.postalCode} inputMode="numeric"
                onChange={(e) => set("postalCode", e.target.value)}
                placeholder={t("checkout.postalCodePlaceholder")} autoComplete="postal-code"
              />
              {err("postalCode")}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5 md:p-6">
          <h2 className="mb-5 flex items-center gap-2.5 text-[14px] font-bold text-white">
            <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
            {t("checkout.addressTitle")}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="province">{t("checkout.provinceLabel")}</label>
              <select
                id="province" className="field" value={form.province}
                onChange={(e) => set("province", e.target.value)}
              >
                {PROVINCES.map((p) => (
                  <option key={p} value={p} className="bg-ink-900">{p}</option>
                ))}
              </select>
              {err("province")}
            </div>
            <div>
              <label className="field-label" htmlFor="city">{t("checkout.cityLabel")}</label>
              <input
                id="city" className="field" value={form.city}
                onChange={(e) => set("city", e.target.value)}
                placeholder={t("checkout.cityPlaceholder")} required
              />
              {err("city")}
            </div>
          </div>

          <div className="mt-4">
            <label className="field-label" htmlFor="address">{t("checkout.addressLabel")}</label>
            <textarea
              id="address" className="field min-h-[110px] resize-y" value={form.address}
              onChange={(e) => set("address", e.target.value)}
              placeholder={t("checkout.addressPlaceholder")} required
            />
            {err("address")}
          </div>

          <div className="mt-4">
            <label className="field-label" htmlFor="note">{t("checkout.noteLabel")}</label>
            <textarea
              id="note" className="field min-h-[80px] resize-y" value={form.note}
              onChange={(e) => set("note", e.target.value)}
              placeholder={t("checkout.notePlaceholder")}
            />
            {err("note")}
          </div>
        </GlassCard>

        {payments.length > 0 && (
          <GlassCard className="p-5 md:p-6">
            <h2 className="mb-5 flex items-center gap-2.5 text-[14px] font-bold text-white">
              <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
              {t("checkout.paymentTitle")}
            </h2>

            <div className={`grid gap-3 ${payments.length === 1 ? "" : "sm:grid-cols-" + Math.min(payments.length, 3)}`}>
              {payments.map(({ value, Icon, desc }) => {
                const active = payment === value;
                return (
                  <button
                    key={value} type="button" onClick={() => setPayment(value)}
                    className={`rounded-2xl border p-4 text-right transition-all duration-400 ease-luxe ${
                      active
                        ? "border-gold-400/55 bg-gold-400/[0.1]"
                        : "border-white/10 bg-white/[0.03] hover:border-white/20"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? "text-gold-300" : "text-white/45"}`} strokeWidth={1.6} />
                    <span className="mt-2.5 block text-[12.5px] font-bold text-white">
                      {PAYMENT_LABELS[value] ?? value}
                    </span>
                    <span className="mt-1 block text-[10.5px] leading-[1.8] text-white/40">{desc}</span>
                  </button>
                );
              })}
            </div>
          </GlassCard>
        )}
      </div>

      <div className="lg:col-span-5">
        <div className="glass-strong glow-border sticky top-28 rounded-[1.75rem] p-5">
          <h2 className="text-[14px] font-black text-white">
            {t("checkout.orderSummaryTitle")} ({toFa(count)} {t("checkout.orderSummarySuffix")})
          </h2>

          <ul className="mt-4 max-h-[280px] space-y-2.5 overflow-y-auto no-scrollbar">
            {items.map((line) => (
              <li key={line.id} className="flex items-center gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10">
                  <SmartImage src={line.image} alt={line.name} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12px] font-bold text-white">{line.name}</span>
                  <span className="mt-0.5 block text-[10.5px] text-white/40">
                    {toFa(line.quantity)} × {formatPrice(line.price)} {unit}
                  </span>
                </span>
                <span className="shrink-0 text-[11.5px] font-bold text-gold-200">
                  {formatPrice(line.price * line.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2.5 border-t border-white/[0.07] pt-4 text-[12px]">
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

          {error && !errorField && (
            <p className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-3 text-[11.5px] leading-[1.9] text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting || items.length === 0} className="btn-primary mt-5 w-full">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowLeft className="h-4 w-4" />}
            {t("checkout.submitCta")}
          </button>

          {t("checkout.finalNote") && (
            <p className="mt-4 border-t border-white/[0.07] pt-3.5 text-[10.5px] leading-[1.9] text-white/35">
              {t("checkout.finalNote")}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
