import Link from "next/link";
import { ArrowLeft, Compass, PhoneCall } from "lucide-react";
import { getSiteInfo, getT, pick } from "@/lib/content";
import { toFa } from "@/lib/utils";

export const metadata = { title: "صفحه یافت نشد" };

/** صفحه ۴۰۴ — متن‌ها و میان‌برها از پنل مدیریت خوانده می‌شود */
export default async function NotFound() {
  const [t, site] = await Promise.all([getT(), getSiteInfo()]);
  const txt = pick(t, "page.notfound.");

  const links = [
    { href: "/products", label: txt.linkProducts },
    { href: "/shop", label: txt.linkShop },
    { href: "/projects", label: txt.linkProjects },
    { href: "/catalog", label: txt.linkCatalog },
    { href: "/blog", label: txt.linkBlog },
    { href: "/contact", label: txt.linkContact },
  ].filter((l) => l.label.trim().length > 0);

  return (
    <section className="container-luxe flex min-h-[70vh] items-center justify-center py-16">
      <div className="glass w-full max-w-xl rounded-[1.6rem] p-8 text-center sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-gold-400/25 bg-gold-400/10 text-gold-200">
          <Compass className="h-6 w-6" strokeWidth={1.6} />
        </span>

        <p className="mt-6 text-[44px] font-black leading-none text-gradient-gold">{toFa(404)}</p>
        {txt.title && <h1 className="mt-3 text-[17px] font-black text-white">{txt.title}</h1>}
        {txt.desc && (
          <p className="mx-auto mt-3 max-w-md text-[12px] leading-[2.1] text-white/45">{txt.desc}</p>
        )}

        {links.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[11.5px] font-bold text-white/65 transition hover:border-gold-400/40 hover:text-gold-200"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}

        {(site.phoneHref || txt.homeCta) && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {txt.homeCta && (
              <Link href="/" className="btn-primary">
                {txt.homeCta}
                <ArrowLeft className="h-4 w-4" />
              </Link>
            )}
            {site.phoneHref && (
              <a href={site.phoneHref} className="btn-glass" dir="ltr">
                <PhoneCall className="h-4 w-4" />
                {site.phoneFa}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
