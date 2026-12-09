"use client";

import { ProductCard } from "./ProductCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { PackageSearch, Phone } from "lucide-react";
import { useT } from "@/components/providers/ContentProvider";
import { telHrefClient } from "@/lib/phone";
import type { ProductCardData } from "@/lib/types";

export function ProductGrid({
  products,
  emptyTitle,
  emptyDesc,
  cols = 4,
}: {
  products: ProductCardData[];
  emptyTitle?: string;
  emptyDesc?: string;
  cols?: 3 | 4;
}) {
  const t = useT();

  if (products.length === 0) {
    const title = emptyTitle ?? t("card.emptyTitle");
    const desc = emptyDesc ?? t("card.emptyDesc");
    const phoneHref = telHrefClient(t("contact.phone"));
    const phoneFa = t("contact.phoneFa");

    if (!title && !desc && !phoneHref) return null;

    return (
      <GlassCard className="mx-auto max-w-xl p-6 text-center sm:p-10">
        <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/30 sm:h-16 sm:w-16">
          <PackageSearch className="h-7 w-7" strokeWidth={1.4} />
        </span>
        {title && <h3 className="text-[15px] font-bold text-white sm:text-base">{title}</h3>}
        {desc && (
          <p className="mx-auto mt-2.5 max-w-md text-[12px] leading-[2] text-white/45">{desc}</p>
        )}
        {phoneHref && (
          <a href={phoneHref} className="btn-primary btn-sm mt-6">
            <Phone className="h-3.5 w-3.5" />
            {phoneFa}
          </a>
        )}
      </GlassCard>
    );
  }

  return (
    <div
      className={
        cols === 3
          ? "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
          : "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
      }
    >
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} priority={i < 4} />
      ))}
    </div>
  );
}
