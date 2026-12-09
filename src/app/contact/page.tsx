import type { Metadata } from "next";
import { Clock, Mail, MapPin, PhoneCall, Smartphone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { SOCIAL_ICONS } from "@/lib/icons";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  const title = t("page.contact.title");
  const highlight = t("page.contact.highlight");
  return {
    title: [title, highlight].filter(Boolean).join(" ") || undefined,
    description: t("page.contact.description") || undefined,
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const [t, site] = await Promise.all([getT(), getSiteInfo()]);
  const txt = pick(t, "page.contact.");

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    url: `${site.url}/contact`,
    ...(site.name ? { name: site.name } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.address
      ? { address: { "@type": "PostalAddress", addressCountry: "IR", streetAddress: site.address } }
      : {}),
    ...(site.workHours ? { openingHours: site.workHours } : {}),
  };

  const cards = [
    site.phoneHref && {
      Icon: PhoneCall,
      label: txt.phoneLabel,
      value: site.phoneFa || site.phone,
      href: site.phoneHref,
      gold: true,
    },
    site.mobileHref && {
      Icon: Smartphone,
      label: txt.mobileLabel,
      value: site.mobileFa || site.mobile,
      href: site.mobileHref,
      gold: false,
    },
    site.email && {
      Icon: Mail,
      label: txt.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
      gold: false,
    },
    site.workHours && {
      Icon: Clock,
      label: txt.hoursLabel,
      value: site.workHours,
      href: undefined,
      gold: false,
    },
  ].filter(Boolean) as {
    Icon: typeof PhoneCall;
    label?: string;
    value: string;
    href?: string;
    gold: boolean;
  }[];

  const hasAddressCard = Boolean(site.address || site.mapEmbed);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={txt.eyebrow}
        title={txt.title}
        highlight={txt.highlight}
        description={txt.description}
        crumbs={[{ title: txt.crumb }]}
      />

      <section className="pb-14">
        <div className="container-luxe">
          {cards.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {cards.map(({ Icon, label, value, href, gold }, i) => (
                <Reveal key={`${label}-${i}`} delay={i * 0.06}>
                  <GlassCard className="h-full p-4 text-center sm:p-5">
                    <span className="mx-auto grid h-10 w-10 place-items-center rounded-2xl border border-gold-400/25 bg-gold-400/10 text-gold-200 sm:h-11 sm:w-11">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    {label && (
                      <span className="mt-2.5 block text-[10.5px] text-white/40 sm:mt-3.5">{label}</span>
                    )}
                    {href ? (
                      <a
                        href={href}
                        dir="ltr"
                        className={
                          gold
                            ? "mt-1 block break-all text-[13px] font-black text-gradient-gold sm:text-[15px]"
                            : "mt-1 block break-all text-[11.5px] font-bold text-white sm:text-[12.5px]"
                        }
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="mt-1 block text-[11px] font-bold leading-[1.9] text-white sm:text-[11.5px]">
                        {value}
                      </span>
                    )}
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
            <Reveal>
              <ContactForm
                title={txt.formTitle}
                description={txt.formDesc}
                submitLabel={txt.formSubmit}
              />
            </Reveal>

            <div className="space-y-5">
              {hasAddressCard && (
                <Reveal delay={0.08}>
                  <GlassCard className="p-5">
                    {txt.addressTitle && (
                      <h2 className="flex items-center gap-2 text-[13.5px] font-black text-white">
                        <MapPin className="h-4 w-4 text-gold-300" />
                        {txt.addressTitle}
                      </h2>
                    )}
                    {site.address && (
                      <p className="mt-3 text-[11.5px] leading-[2.2] text-white/50">
                        {site.address}
                      </p>
                    )}

                    {site.mapEmbed && (
                      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                        <iframe
                          src={site.mapEmbed}
                          title={txt.mapTitle || undefined}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          className="h-56 w-full border-0 grayscale-[0.35] contrast-[1.1]"
                        />
                      </div>
                    )}
                  </GlassCard>
                </Reveal>
              )}

              {site.socials.length > 0 && (
                <Reveal delay={0.14}>
                  <GlassCard className="p-5">
                    {txt.socialTitle && (
                      <h2 className="text-[13.5px] font-black text-white">{txt.socialTitle}</h2>
                    )}
                    <div className="mt-4 grid gap-2.5">
                      {site.socials.map((s) => {
                        const Icon = SOCIAL_ICONS[s.id] ?? PhoneCall;
                        return (
                          <a
                            key={s.id}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-3 text-[12px] font-bold text-white/65 transition hover:border-gold-400/30 hover:text-gold-200"
                          >
                            <Icon className="h-4 w-4 text-gold-300" strokeWidth={1.7} />
                            {s.label || s.id}
                          </a>
                        );
                      })}
                    </div>
                  </GlassCard>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
