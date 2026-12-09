import type { ReactNode } from "react";
import Link from "next/link";
import { ShieldCheck, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { getSiteInfo, getT } from "@/lib/content";

/** پوسته شیشه‌ای مشترک صفحات ورود و ثبت‌نام — متن‌ها از پنل مدیریت */
export async function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const [t, site] = await Promise.all([getT(), getSiteInfo()]);

  const hasAside =
    Boolean(t("auth.aside.title") || t("auth.aside.desc")) ||
    Boolean(site.phoneHref && t("auth.aside.supportLabel"));

  return (
    <section className="section-py">
      <div className="container-luxe">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12">
          {hasAside && (
            <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-center">
              <Logo />
              {t("auth.aside.title") && (
                <h2 className="mt-8 text-2xl font-black leading-[1.7] text-white">
                  {t("auth.aside.title")}
                </h2>
              )}
              {t("auth.aside.desc") && (
                <p className="mt-4 text-[12.5px] leading-[2.2] text-white/50">
                  {t("auth.aside.desc")}
                </p>
              )}

              {(t("auth.aside.secureNote") || (site.phoneHref && t("auth.aside.supportLabel"))) && (
                <ul className="mt-7 space-y-3 text-[11.5px] text-white/55">
                  {t("auth.aside.secureNote") && (
                    <li className="flex items-center gap-2.5">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
                      {t("auth.aside.secureNote")}
                    </li>
                  )}
                  {site.phoneHref && t("auth.aside.supportLabel") && (
                    <li className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-gold-300" />
                      {t("auth.aside.supportLabel")}{" "}
                      <a href={site.phoneHref} dir="ltr" className="text-gold-200">
                        {site.phoneFa}
                      </a>
                    </li>
                  )}
                </ul>
              )}

              {t("auth.aside.noAccountNote") && (
                <p className="mt-8 text-[11px] text-white/35">
                  {t("auth.aside.catalogLink") ? (
                    <>
                      {t("auth.aside.noAccountNote").replace(t("auth.aside.catalogLink"), "").trim()}{" "}
                      <Link href="/products" className="text-gold-300">
                        {t("auth.aside.catalogLink")}
                      </Link>
                    </>
                  ) : (
                    t("auth.aside.noAccountNote")
                  )}
                </p>
              )}
            </div>
          )}

          <div className={hasAside ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="glass-strong glow-border liquid-sheen relative overflow-hidden rounded-[1.85rem] p-6 md:p-8">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_80%_at_50%_0%,rgba(224,170,67,0.12),transparent_65%)]" />
              {title && <h1 className="text-xl font-black text-white">{title}</h1>}
              {subtitle && (
                <p className="mt-2 text-[12px] leading-[2] text-white/45">{subtitle}</p>
              )}
              <div className="mt-7">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
