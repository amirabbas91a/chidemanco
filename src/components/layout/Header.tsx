"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown, LayoutGrid, Phone, Search, ShoppingBag, ShoppingCart, User,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { MegaMenu } from "./MegaMenu";
import { MenuDrawer } from "./MenuDrawer";
import { SearchDialog } from "./SearchDialog";
import { useCart } from "@/components/providers/CartProvider";
import { cn, toFa } from "@/lib/utils";
import type { NavCategory } from "@/lib/types";
import type { MenuItem, SiteInfo, TextMap } from "@/lib/content";

export function Header({
  categories,
  shopCategories,
  isAuthed: initialAuthed = false,
  isAdmin: initialAdmin = false,
  site,
  menu,
  txt,
  mega: megaTxt,
  drawer: drawerTxt,
  search: searchTxt,
}: {
  categories: NavCategory[];
  shopCategories: NavCategory[];
  isAuthed?: boolean;
  isAdmin?: boolean;
  site: SiteInfo;
  menu: MenuItem[];
  txt: TextMap;
  mega: TextMap;
  drawer: TextMap;
  search: TextMap;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<"catalog" | "shop" | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [isAuthed, setIsAuthed] = useState(initialAuthed);
  const [isAdmin, setIsAdmin] = useState(initialAdmin);
  const pathname = usePathname();
  const { count, setOpenDrawer } = useCart();

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!alive || !data?.user) return;
        setIsAuthed(true);
        setIsAdmin(["ADMIN", "SUPER_ADMIN", "EDITOR"].includes(data.user.role));
      })
      .catch(() => null);
    return () => {
      alive = false;
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMega(null); setDrawer(false); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[110] pt-3">
        <div className="container-luxe">
          <div
            className={cn(
              "relative flex items-center justify-between gap-2 rounded-[1.6rem] px-2.5 py-2.5 transition-colors duration-300 sm:gap-3 sm:px-3.5 md:px-5",
              scrolled
                ? "glass-strong glow-border shadow-glass-lg"
                : "border border-white/[0.08] bg-[#0a0f1d]/80 backdrop-blur-md"
            )}
          >
            {/* ---------- سمت راست: ناوبری اصلی ---------- */}
            <nav className="flex items-center gap-1 sm:gap-1.5">
              <div
                className="relative"
                onMouseEnter={() => setMega("catalog")}
                onMouseLeave={() => setMega(null)}
              >
                <Link
                  href="/products"
                  aria-expanded={mega === "catalog"}
                  className={cn(
                    "group flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[12px] font-semibold transition-all duration-400 sm:px-3.5 sm:py-2.5 sm:text-[13px]",
                    active("/products")
                      ? "bg-gold-400/[0.12] text-gold-200"
                      : "text-white/75 hover:bg-white/[0.07] hover:text-white"
                  )}
                >
                  <LayoutGrid className="h-4 w-4 shrink-0 text-gold-300/90" />
                  {txt.products}
                  <ChevronDown
                    className={cn(
                      "hidden h-3.5 w-3.5 text-white/40 transition-transform duration-400 sm:block",
                      mega === "catalog" && "rotate-180 text-gold-300"
                    )}
                  />
                </Link>
                <MegaMenu
                  open={mega === "catalog"}
                  categories={categories}
                  basePath="/products"
                  onNavigate={() => setMega(null)}
                  txt={megaTxt}
                  phoneHref={site.phoneHref}
                  phoneFa={site.phoneFa}
                />
              </div>

              <div
                className="relative hidden sm:block"
                onMouseEnter={() => setMega("shop")}
                onMouseLeave={() => setMega(null)}
              >
                <Link
                  href="/shop"
                  className={cn(
                    "flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-400",
                    active("/shop")
                      ? "bg-brand-500/15 text-brand-100"
                      : "text-white/75 hover:bg-white/[0.07] hover:text-white"
                  )}
                >
                  <ShoppingBag className="h-4 w-4 text-brand-300/90" />
                  {txt.shop}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-white/40 transition-transform duration-400",
                      mega === "shop" && "rotate-180 text-brand-300"
                    )}
                  />
                </Link>
                <MegaMenu
                  open={mega === "shop"}
                  categories={shopCategories}
                  basePath="/shop"
                  onNavigate={() => setMega(null)}
                  txt={megaTxt}
                  phoneHref={site.phoneHref}
                  phoneFa={site.phoneFa}
                />
              </div>

              <button
                onClick={() => setDrawer(true)}
                aria-label={txt.menu ? `باز کردن ${txt.menu}` : "باز کردن منو"}
                className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 text-[12px] font-semibold text-white/85 transition-all duration-400 hover:border-gold-400/45 hover:bg-white/[0.09] hover:text-white sm:px-3.5 sm:py-2.5 sm:text-[13px]"
              >
                <span className="flex flex-col gap-[3px]">
                  <span className="block h-[1.5px] w-4 rounded-full bg-gold-300 transition-all duration-400 group-hover:w-3" />
                  <span className="block h-[1.5px] w-3 rounded-full bg-white/70 transition-all duration-400 group-hover:w-4" />
                  <span className="block h-[1.5px] w-4 rounded-full bg-gold-300 transition-all duration-400 group-hover:w-2.5" />
                </span>
                {txt.menu && <span className="hidden xs:inline">{txt.menu}</span>}
              </button>
            </nav>

            {/* ---------- سمت چپ: ابزارها + تلفن + لوگو ---------- */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                onClick={() => setSearch(true)}
                aria-label={txt.searchAria || "جستجو"}
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/65 transition-all duration-400 hover:border-gold-400/40 hover:text-gold-200 sm:h-10 sm:w-10"
              >
                <Search className="h-[17px] w-[17px]" />
              </button>

              <button
                onClick={() => setOpenDrawer(true)}
                aria-label={txt.cartAria || "سبد خرید"}
                className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/65 transition-all duration-400 hover:border-gold-400/40 hover:text-gold-200 sm:h-10 sm:w-10"
              >
                <ShoppingCart className="h-[17px] w-[17px]" />
                {count > 0 && (
                  <span
                    className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 px-1 text-[9px] font-black text-ink-950"
                  >
                    {toFa(count)}
                  </span>
                )}
              </button>

              <Link
                href={isAdmin ? "/admin" : isAuthed ? "/account" : "/login"}
                aria-label={
                  isAuthed ? txt.accountAria || "حساب کاربری" : txt.loginAria || "ورود"
                }
                className="hidden h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/65 transition-all duration-400 hover:border-gold-400/40 hover:text-gold-200 sm:grid"
              >
                <User className="h-[17px] w-[17px]" />
              </Link>

              {site.phoneFa && site.phoneHref && (
                <a
                  href={site.phoneHref}
                  className="group relative hidden items-center gap-2.5 overflow-hidden rounded-xl border border-gold-400/25 bg-gold-400/[0.08] px-3.5 py-2 transition-all duration-500 hover:border-gold-400/60 hover:bg-gold-400/[0.14] lg:flex"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-gold-300 to-gold-600 text-ink-950">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="relative flex flex-col leading-none">
                    {txt.callLabel && (
                      <span className="text-[9px] text-gold-200/70">{txt.callLabel}</span>
                    )}
                    <span className="mt-1 text-[13px] font-black tracking-wide text-white" dir="ltr">
                      {site.phoneFa}
                    </span>
                  </span>
                </a>
              )}

              {site.phoneHref && (
                <a
                  href={site.phoneHref}
                  aria-label={site.phoneFa ? `تماس با ${site.phoneFa}` : "تماس تلفنی"}
                  className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-ink-950 transition-transform duration-400 hover:scale-105 sm:h-10 sm:w-10 lg:hidden"
                >
                  <Phone className="h-[17px] w-[17px]" />
                </a>
              )}

              <span className="mx-1 hidden h-8 w-px bg-white/10 md:block" />
              <Logo compact className="md:!hidden" name={site.name} />
              <Logo
                className="hidden md:flex"
                name={site.name}
                line1={site.logo.line1}
                line2={site.logo.line2}
                latin={site.logo.latin}
              />
            </div>
          </div>
        </div>
      </header>

      <MenuDrawer
        open={drawer}
        onClose={() => setDrawer(false)}
        isAuthed={isAuthed}
        site={site}
        menu={menu}
        txt={drawerTxt}
      />
      <SearchDialog open={search} onClose={() => setSearch(false)} txt={searchTxt} />
    </>
  );
}
