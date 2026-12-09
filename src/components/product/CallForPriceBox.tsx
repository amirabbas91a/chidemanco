"use client";

import Link from "next/link";
import { MessageCircle, Phone, Send, FileText } from "lucide-react";
import { useT } from "@/components/providers/ContentProvider";
import { telHrefClient } from "@/lib/phone";

/** جعبه «تماس بگیرید» — جایگزین قیمت در محصولات نمایشگاهی */
export function CallForPriceBox({ productName }: { productName: string }) {
  const t = useT();
  const phone = t("contact.phone");
  const phoneHref = telHrefClient(phone);
  const phoneFa = t("contact.phoneFa");
  const whatsapp = t("social.whatsapp");
  const telegram = t("social.telegram");

  const waText = encodeURIComponent(`سلام، برای محصول «${productName}» درخواست استعلام قیمت دارم.`);
  const hasContact = Boolean(phoneHref || whatsapp || telegram);

  if (!hasContact && !t("card.callForPrice")) return null;

  return (
    <div className="glass-strong glow-border liquid-sheen relative overflow-hidden rounded-[1.75rem] p-5">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_100%_at_50%_0%,rgba(224,170,67,0.14),transparent_65%)]" />

      {t("page.products.priceNote") && (
        <p className="text-[11px] text-white/45">{t("page.products.priceNote")}</p>
      )}
      {t("card.callForPrice") && (
        <p className="mt-2 flex items-center gap-2 text-2xl font-black text-gradient-gold">
          <Phone className="h-6 w-6 text-gold-300" />
          {t("card.callForPrice")}
        </p>
      )}
      {t("page.products.priceDesc") && (
        <p className="mt-2.5 text-[11.5px] leading-[2] text-white/50">
          {t("page.products.priceDesc")}
        </p>
      )}

      {(phoneHref || whatsapp || telegram) && (
        <div className="mt-5 flex flex-col gap-2.5">
          {phoneHref && (
            <a href={phoneHref} className="btn-primary w-full">
              <Phone className="h-4 w-4" />
              <span dir="ltr" className="font-black tracking-wide">{phoneFa}</span>
            </a>
          )}

          {(whatsapp || telegram) && (
            <div className="grid grid-cols-2 gap-2.5">
              {whatsapp && (
                <a
                  href={`${whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !px-3 text-[11.5px]"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  {t("social.whatsapp.label")}
                </a>
              )}
              {telegram && (
                <a
                  href={telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !px-3 text-[11.5px]"
                >
                  <Send className="h-4 w-4 text-brand-300" />
                  {t("social.telegram.label")}
                </a>
              )}
            </div>
          )}

          <Link href="/contact" className="btn-ghost !justify-center text-[11.5px]">
            <FileText className="h-4 w-4" />
            {t("page.products.inquiryCta")}
          </Link>
        </div>
      )}
    </div>
  );
}
