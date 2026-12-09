"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Loader2, PackageSearch, Phone } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartImage } from "@/components/ui/SmartImage";
import { useT } from "@/components/providers/ContentProvider";
import { ORDER_STATUS_LABELS, PAYMENT_LABELS } from "@/lib/site";
import { telHrefClient } from "@/lib/phone";
import { formatDateTime, formatPrice, toFa } from "@/lib/utils";

type TrackedOrder = {
  number: string;
  fullName: string;
  province: string;
  city: string;
  address: string;
  status: string;
  payment: string;
  subtotal: number;
  shipping: number;
  total: number;
  trackingCode: string | null;
  createdAt: string;
  items: { id: string; name: string; price: number; quantity: number; image: string | null }[];
};

const STEPS = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"];

export function TrackForm({ initialNumber = "" }: { initialNumber?: string }) {
  const t = useT();
  const unit = t("card.priceUnit");
  const phoneHref = telHrefClient(t("contact.phone"));

  const [number, setNumber] = useState(initialNumber);
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const search = useCallback(
    async (num: string, tel: string) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/orders/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ number: num, phone: tel }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          setOrder(null);
          setError(data?.error ?? t("track.notFound"));
          return;
        }
        setOrder(data.order as TrackedOrder);
      } catch {
        setError(t("track.networkError"));
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    if (initialNumber) setNumber(initialNumber);
  }, [initialNumber]);

  const activeStep = order ? STEPS.indexOf(order.status) : -1;
  const canceled = order?.status === "CANCELED" || order?.status === "REFUNDED";

  return (
    <div className="space-y-6">
      <GlassCard className="p-5 md:p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void search(number, phone);
          }}
          className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]"
        >
          <div>
            <label className="field-label" htmlFor="track-number">{t("track.numberLabel")}</label>
            <input
              id="track-number" className="field" value={number} dir="ltr"
              onChange={(e) => setNumber(e.target.value)}
              placeholder={t("track.numberPlaceholder")} required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="track-phone">{t("track.phoneLabel")}</label>
            <input
              id="track-phone" className="field" value={phone} inputMode="tel"
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t("track.phonePlaceholder")} required
            />
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <PackageSearch className="h-4 w-4" />}
              {t("track.submitCta")}
            </button>
          </div>
        </form>

        {error && (
          <p className="mt-4 flex flex-wrap items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-3 text-[11.5px] leading-[1.9] text-rose-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
            {phoneHref && (
              <a href={phoneHref} className="mr-auto inline-flex shrink-0 items-center gap-1 text-gold-200">
                <Phone className="h-3 w-3" /> {t("contact.phoneFa")}
              </a>
            )}
          </p>
        )}
      </GlassCard>

      {order && (
        <>
          <GlassCard className="p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] text-white/40">{t("track.orderNumberLabel")}</span>
                <p dir="ltr" className="mt-0.5 text-left text-[15px] font-black text-white">{order.number}</p>
              </div>
              <span className={`badge ${canceled ? "!border-rose-400/30 !bg-rose-500/[0.12] !text-rose-200" : "!border-emerald-400/30 !bg-emerald-500/[0.12] !text-emerald-200"}`}>
                {ORDER_STATUS_LABELS[order.status] ?? order.status}
              </span>
            </div>

            {!canceled && (
              <ol className="mt-7 grid gap-3 sm:grid-cols-5">
                {STEPS.map((s, i) => {
                  const done = i <= activeStep;
                  return (
                    <li key={s} className="flex items-center gap-2.5 sm:flex-col sm:text-center">
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border text-[11px] font-black transition-all duration-500 ${
                          done
                            ? "border-gold-400/55 bg-gold-400/15 text-gold-200"
                            : "border-white/10 bg-white/[0.03] text-white/30"
                        }`}
                      >
                        {toFa(i + 1)}
                      </span>
                      <span className={`text-[11px] ${done ? "text-white/80" : "text-white/35"}`}>
                        {ORDER_STATUS_LABELS[s]}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}

            <dl className="mt-7 grid gap-3 border-t border-white/[0.07] pt-5 text-[11.5px] sm:grid-cols-2">
              <div className="flex gap-2">
                <dt className="text-white/40">{t("track.dateLabel")}</dt>
                <dd className="text-white/75">{formatDateTime(order.createdAt)}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-white/40">{t("track.paymentLabel")}</dt>
                <dd className="text-white/75">{PAYMENT_LABELS[order.payment] ?? order.payment}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-white/40">{t("track.recipientLabel")}</dt>
                <dd className="text-white/75">{order.fullName}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-white/40">{t("track.destinationLabel")}</dt>
                <dd className="text-white/75">{order.province} — {order.city}</dd>
              </div>
              {order.trackingCode && (
                <div className="flex gap-2 sm:col-span-2">
                  <dt className="text-white/40">{t("track.trackingCodeLabel")}</dt>
                  <dd dir="ltr" className="text-gold-200">{order.trackingCode}</dd>
                </div>
              )}
              <div className="flex gap-2 sm:col-span-2">
                <dt className="text-white/40">{t("track.addressLabel")}</dt>
                <dd className="text-white/75">{order.address}</dd>
              </div>
            </dl>
          </GlassCard>

          <GlassCard className="p-5 md:p-6">
            <h2 className="mb-4 text-[14px] font-bold text-white">{t("track.itemsTitle")}</h2>
            <ul className="space-y-3">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 border-b border-white/[0.05] pb-3 last:border-0 last:pb-0">
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10">
                    <SmartImage src={item.image} alt={item.name} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-bold text-white">{item.name}</span>
                    <span className="mt-0.5 block text-[10.5px] text-white/40">
                      {toFa(item.quantity)} × {formatPrice(item.price)} {unit}
                    </span>
                  </span>
                  <span className="shrink-0 text-[12px] font-bold text-gold-200">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-end justify-between border-t border-white/[0.07] pt-4">
              <span className="text-[12px] text-white/50">{t("track.totalLabel")}</span>
              <span className="text-xl font-black text-gradient-gold">
                {formatPrice(order.total)}
                <span className="mr-1 text-[11px] font-normal text-white/45">{unit}</span>
              </span>
            </div>
          </GlassCard>
        </>
      )}
    </div>
  );
}
