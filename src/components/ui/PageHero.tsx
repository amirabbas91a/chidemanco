import Link from "next/link";
import { ChevronLeft, Home } from "lucide-react";
import { Reveal } from "./Reveal";
import { getSiteInfo, getT } from "@/lib/content";

export type Crumb = { title: string; href?: string };

/**
 * سرصفحه صفحات داخلی. همه متن‌ها اختیاری‌اند؛ اگر خالی باشند چیزی رندر نمی‌شود.
 * برچسب «خانه» و توضیح مسیر راهنما را خودش از پنل مدیریت می‌خواند.
 * علاوه بر نمایش، مسیر راهنما را به صورت BreadcrumbList برای گوگل هم منتشر می‌کند.
 */
export async function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  crumbs = [],
  children,
}: {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  const [t, site] = await Promise.all([getT(), getSiteInfo()]);
  const homeLabel = t("header.home");
  const crumbList = crumbs.filter((c) => c.title.trim().length > 0);

  const hasTitle = Boolean(title?.trim() || highlight?.trim());
  const hasCrumbs = Boolean(homeLabel || crumbList.length > 0);
  const hasText = hasTitle || Boolean(eyebrow?.trim() || description?.trim());

  if (!hasCrumbs && !hasText && !children) return null;

  /** داده ساخت‌یافته مسیر راهنما — برای نمایش مسیر در نتایج گوگل */
  const breadcrumbLd =
    crumbList.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: homeLabel || "خانه", item: site.url },
            ...crumbList.map((c, i) => ({
              "@type": "ListItem",
              position: i + 2,
              name: c.title,
              ...(c.href ? { item: `${site.url}${c.href}` } : {}),
            })),
          ],
        }
      : null;

  return (
    <section className="relative overflow-hidden pb-10 pt-4 md:pb-14 md:pt-8">
      {breadcrumbLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_70%_0%,rgba(224,170,67,0.10),transparent_60%)]" />

      <div className="container-luxe">
        {hasCrumbs && (
          <Reveal direction="none">
            <nav
              aria-label={t("header.breadcrumbAria") || undefined}
              className="mb-7 flex flex-wrap items-center gap-1.5 text-[11px] text-white/40"
            >
              <Link href="/" className="flex items-center gap-1.5 hover:text-gold-200">
                <Home className="h-3.5 w-3.5" />
                {homeLabel}
              </Link>
              {crumbList.map((c, i) => (
                <span key={`${c.title}-${i}`} className="flex items-center gap-1.5">
                  <ChevronLeft className="h-3.5 w-3.5 text-white/20" />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold-200">{c.title}</Link>
                  ) : (
                    <span className="text-white/70">{c.title}</span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        )}

        {hasText && (
          <div className="max-w-3xl">
            {eyebrow && (
              <Reveal direction="none">
                <span className="badge-gold">{eyebrow}</span>
              </Reveal>
            )}
            {hasTitle && (
              <Reveal delay={0.05}>
                <h1 className="mt-4 text-balance text-[1.6rem] font-black leading-[1.55] sm:mt-5 sm:text-3xl sm:leading-[1.45] md:text-[2.65rem]">
                  {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
                </h1>
              </Reveal>
            )}
            {description && (
              <Reveal delay={0.12}>
                <p className="mt-4 text-[12.5px] leading-[2.15] text-white/55 sm:mt-5 sm:text-[13px] sm:leading-[2.25] md:text-[14.5px]">
                  {description}
                </p>
              </Reveal>
            )}
          </div>
        )}

        {children && <Reveal delay={0.18}>{children}</Reveal>}
      </div>
    </section>
  );
}
