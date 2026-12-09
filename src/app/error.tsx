"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, PhoneCall, RotateCcw } from "lucide-react";
import { useT } from "@/components/providers/ContentProvider";
import { telHrefClient } from "@/lib/phone";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT();
  const phoneHref = telHrefClient(t("contact.phone"));

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-luxe flex min-h-[70vh] items-center justify-center py-16">
      <div className="glass w-full max-w-xl rounded-[1.6rem] p-8 text-center sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-rose-400/30 bg-rose-400/10 text-rose-200">
          <AlertTriangle className="h-6 w-6" strokeWidth={1.6} />
        </span>

        {t("page.error.title") && (
          <h1 className="mt-6 text-[17px] font-black text-white">{t("page.error.title")}</h1>
        )}
        {t("page.error.desc") && (
          <p className="mx-auto mt-3 max-w-md text-[12px] leading-[2.1] text-white/45">
            {t("page.error.desc")}
          </p>
        )}

        {error.digest && (
          <p className="mt-3 text-[10.5px] text-white/25" dir="ltr">
            کد خطا: {error.digest}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            <RotateCcw className="h-4 w-4" />
            {t("page.error.retryCta")}
          </button>
          <Link href="/" className="btn-glass">
            {t("page.error.homeCta")}
          </Link>
          {phoneHref && (
            <a href={phoneHref} className="btn-glass" dir="ltr">
              <PhoneCall className="h-4 w-4" />
              {t("contact.phoneFa")}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
