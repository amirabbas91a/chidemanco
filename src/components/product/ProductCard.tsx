"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, Phone, ShoppingCart, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { useCart } from "@/components/providers/CartProvider";
import { useT } from "@/components/providers/ContentProvider";
import { telHrefClient } from "@/lib/phone";
import { cn, formatPrice, toFa } from "@/lib/utils";
import type { ProductCardData } from "@/lib/types";

export function ProductCard({
  product,
  index = 0,
  priority = false,
}: {
  product: ProductCardData;
  index?: number;
  priority?: boolean;
}) {
  const { add, loading } = useCart();
  const t = useT();
  const phoneHref = telHrefClient(t("contact.phone"));
  const isShop = product.type === "SHOP";
  const hasPrice = isShop && typeof product.price === "number" && product.price > 0;
  const href = isShop ? `/shop/${product.slug}` : `/products/${product.slug}`;
  const soldOut = isShop && product.stock <= 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
      className="group/card glass glow-border relative flex flex-col overflow-hidden rounded-[1.75rem] transition-transform duration-300 ease-luxe hover:-translate-y-1 hover:shadow-glass-lg"
    >
      <Link href={href} className="relative block aspect-[4/3.2] overflow-hidden">
        <SmartImage
          src={product.image}
          alt={product.name}
          priority={priority}
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 46vw, 23vw"
          className="transition-transform duration-500 ease-luxe group-hover/card:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />

        <span className="absolute right-2.5 top-2.5 flex flex-col gap-1.5 sm:right-3.5 sm:top-3.5">
          {product.featured && t("card.featured") && (
            <span className="badge-gold !px-2 !py-0.5 !text-[9px] sm:!px-3 sm:!py-1 sm:!text-[10px]">
              <Sparkles className="h-3 w-3" /> {t("card.featured")}
            </span>
          )}
          {soldOut && t("card.soldOut") && (
            <span className="badge !border-rose-400/35 !bg-rose-500/15 !px-2 !py-0.5 !text-[9px] !text-rose-200 sm:!px-3 sm:!py-1 sm:!text-[10px]">
              {t("card.soldOut")}
            </span>
          )}
        </span>

        {product.categoryName && (
          <span className="absolute bottom-2.5 right-2.5 max-w-[85%] truncate rounded-full border border-white/15 bg-ink-950/75 px-2 py-0.5 text-[9px] text-white/80 sm:bottom-3.5 sm:right-3.5 sm:px-3 sm:py-1 sm:text-[10px]">
            {product.categoryName}
          </span>
        )}

        <span className="absolute bottom-3.5 left-3.5 hidden h-9 w-9 translate-y-2 place-items-center rounded-xl border border-white/20 bg-ink-950/75 text-white opacity-0 transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100 sm:grid">
          <Eye className="h-4 w-4" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-3 pt-2.5 sm:p-4 sm:pt-3.5">
        <Link href={href}>
          <h3 className="line-clamp-2 text-[12px] font-bold leading-[1.85] text-white transition-colors duration-400 group-hover/card:text-gold-200 sm:text-[13.5px] sm:leading-[1.9]">
            {product.name}
          </h3>
        </Link>

        {product.shortDesc && (
          <p className="mt-1.5 hidden line-clamp-2 text-[11px] leading-[1.9] text-white/45 sm:block">
            {product.shortDesc}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-end justify-between gap-2 border-t border-white/[0.07] pt-3 sm:mt-4 sm:pt-3.5">
          {/* ------- بخش قیمت: کاتالوگ همیشه «تماس بگیرید» ------- */}
          {hasPrice ? (
            <span className="flex min-w-0 flex-col">
              {product.oldPrice && product.oldPrice > (product.price ?? 0) && (
                <span className="text-[10px] text-white/30 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              <span className="text-[13.5px] font-black text-gold-200 sm:text-[15px]">
                {formatPrice(product.price)}
                {t("card.priceUnit") && (
                  <span className="mr-1 text-[10px] font-medium text-white/45">
                    {t("card.priceUnit")}
                  </span>
                )}
              </span>
            </span>
          ) : (
            <a
              href={phoneHref || "/contact"}
              className="group/call flex min-w-0 flex-col leading-tight"
              aria-label={`تماس برای استعلام قیمت ${product.name}`}
            >
              {t("card.inquire") && (
                <span className="hidden text-[9px] text-white/35 sm:block">{t("card.inquire")}</span>
              )}
              <span className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-black text-gold-200 transition-colors group-hover/call:text-gold-100 sm:text-[13px]">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                {t("card.callForPrice")}
              </span>
            </a>
          )}

          {hasPrice && !soldOut ? (
            <button
              onClick={() => add(product.id, 1)}
              disabled={loading}
              aria-label={`افزودن ${product.name} به سبد خرید`}
              className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 sm:h-11 sm:w-11",
                "text-ink-950 transition-all duration-500 hover:scale-105 hover:shadow-glow disabled:opacity-50"
              )}
            >
              <ShoppingCart className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>
          ) : (
            <Link
              href={href}
              aria-label={`مشاهده جزئیات ${product.name}`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.12] bg-white/[0.05] text-white/70 transition-all duration-500 hover:border-gold-400/50 hover:text-gold-200 sm:h-11 sm:w-11"
            >
              <ArrowLeft className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </Link>
          )}
        </div>

        {isShop && hasPrice && product.stock > 0 && product.stock <= 5 && (
          <p className="mt-2 text-[10px] text-amber-200/70">
            {t("card.lowStockPrefix")} {toFa(product.stock)} {t("card.lowStockSuffix")}
          </p>
        )}
      </div>
    </motion.article>
  );
}
