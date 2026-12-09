import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { resolveIcon, SOCIAL_ICONS } from "@/lib/icons";
import { getMenu, getSiteInfo, getT } from "@/lib/content";
import { toFa } from "@/lib/utils";
import type { NavCategory } from "@/lib/types";

export async function Footer({ categories }: { categories: NavCategory[] }) {
  const [t, site, menu] = await Promise.all([getT(), getSiteInfo(), getMenu()]);

  const trust = [1, 2, 3, 4]
    .map((n) => ({ title: t(`footer.trust${n}`), icon: t(`footer.trust${n}.icon`) }))
    .filter((x) => x.title.trim().length > 0);

  const quick = [
    { title: t("header.shop"), href: "/shop" },
    ...menu.map((m) => ({ title: m.title, href: m.href })),
    { title: t("menu.track.title"), href: "/track" },
  ].filter((x) => x.title.trim().length > 0);

  const hasContact = Boolean(site.phoneFa || site.email || site.address || site.workHours);

  return (
    <footer className="relative mt-14 overflow-hidden border-t border-white/[0.07] sm:mt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(224,170,67,0.09),transparent_58%)]" />

      <div className="container-luxe">
        {trust.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 border-b border-white/[0.07] py-6 sm:gap-3 sm:py-8 lg:grid-cols-4">
            {trust.map(({ title, icon }) => {
              const Icon = resolveIcon(icon);
              return (
                <div
                  key={title}
                  className="group flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-3 py-3 transition-all duration-500 hover:border-gold-400/30 hover:bg-white/[0.05] sm:gap-3.5 sm:px-4 sm:py-3.5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold-400/25 bg-gold-400/[0.08] text-gold-300 transition-transform duration-500 group-hover:scale-105 sm:h-11 sm:w-11">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} />
                  </span>
                  <span className="text-[11.5px] font-bold text-white sm:text-[13px]">{title}</span>
                </div>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 py-9 sm:gap-10 sm:py-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo
              name={site.name}
              line1={site.logo.line1}
              line2={site.logo.line2}
              latin={site.logo.latin}
            />
            {t("footer.intro") && (
              <p className="mt-5 max-w-sm text-[12.5px] leading-[2.1] text-white/50">
                {t("footer.intro")}
              </p>
            )}

            {site.socials.length > 0 && (
              <div className="mt-6 flex items-center gap-2.5">
                {site.socials.map((s) => {
                  const Icon = SOCIAL_ICONS[s.id] ?? MessageCircle;
                  return (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label || s.id}
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/55 transition-all duration-500 hover:-translate-y-1 hover:border-gold-400/45 hover:text-gold-200"
                    >
                      <Icon className="h-[17px] w-[17px]" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {categories.length > 0 && (
            <div className="lg:col-span-3">
              {t("footer.col1Title") && (
                <h3 className="mb-4 text-[13px] font-bold text-white">{t("footer.col1Title")}</h3>
              )}
              <ul className="space-y-2.5">
                {categories.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <Link
                      href={`/products/c/${c.slug}`}
                      className="group flex items-center gap-2 text-[12px] text-white/50 hover:text-gold-200"
                    >
                      <span className="h-1 w-1 rounded-full bg-gold-400/60 transition-all duration-300 group-hover:w-3" />
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {quick.length > 0 && (
            <div className="lg:col-span-2">
              {t("footer.col2Title") && (
                <h3 className="mb-4 text-[13px] font-bold text-white">{t("footer.col2Title")}</h3>
              )}
              <ul className="space-y-2.5">
                {quick.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-2 text-[12px] text-white/50 hover:text-gold-200"
                    >
                      <span className="h-1 w-1 rounded-full bg-gold-400/60 transition-all duration-300 group-hover:w-3" />
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="col-span-2 lg:col-span-3">
            {t("footer.col3Title") && (
              <h3 className="mb-4 text-[13px] font-bold text-white">{t("footer.col3Title")}</h3>
            )}
            {hasContact && (
              <ul className="space-y-3.5 text-[12px] text-white/50">
                {site.phoneFa && (
                  <li>
                    <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-gold-200">
                      <Phone className="h-4 w-4 shrink-0 text-gold-300" />
                      <span dir="ltr" className="font-bold tracking-wide text-white/85">
                        {site.phoneFa}
                      </span>
                    </a>
                  </li>
                )}
                {site.email && (
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-2.5 hover:text-gold-200"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-gold-300" />
                      <span dir="ltr">{site.email}</span>
                    </a>
                  </li>
                )}
                {site.address && (
                  <li className="flex items-start gap-2.5 leading-[2]">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                    {site.address}
                  </li>
                )}
                {site.workHours && (
                  <li className="flex items-start gap-2.5 leading-[2]">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                    {site.workHours}
                  </li>
                )}
              </ul>
            )}

            {t("footer.cta") && (
              <Link href="/contact" className="btn-glass btn-sm mt-5 w-full">
                {t("footer.cta")}
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] py-5 text-center text-[10.5px] leading-[1.9] text-white/35 sm:py-6 sm:text-[11px] md:flex-row md:text-right">
          <p>
            © {toFa(new Date().getFullYear())}{" "}
            {site.name && <span className="text-white/60">{site.name}</span>} {t("footer.copyright")}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {t("footer.privacy") && (
              <Link href="/privacy" className="hover:text-white/70">
                {t("footer.privacy")}
              </Link>
            )}
            {t("footer.terms") && (
              <Link href="/terms" className="hover:text-white/70">
                {t("footer.terms")}
              </Link>
            )}
            <span dir="ltr" className="text-white/25">
              {site.domain}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
