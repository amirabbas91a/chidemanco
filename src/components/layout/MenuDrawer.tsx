"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2, BookOpen, Newspaper, PlayCircle, Wrench, PhoneCall,
  X, Instagram, Send, MessageCircle, Linkedin, Video, Mail, MapPin, Clock, LogIn,
  LayoutGrid, ShoppingBag, ArrowLeft,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import type { MenuItem, SiteInfo, TextMap } from "@/lib/content";

const ICONS: Record<string, typeof Building2> = {
  Building2, BookOpen, Newspaper, PlayCircle, Wrench, PhoneCall,
};

const SOCIAL_ICONS: Record<string, typeof Building2> = {
  instagram: Instagram,
  telegram: Send,
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  aparat: Video,
};

export function MenuDrawer({
  open,
  onClose,
  isAuthed,
  site,
  menu,
  txt,
}: {
  open: boolean;
  onClose: () => void;
  isAuthed: boolean;
  site: SiteInfo;
  menu: MenuItem[];
  txt: TextMap;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-[140] bg-ink-950/70 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-[150] flex w-[min(92vw,25rem)] flex-col border-r border-white/10 bg-ink-900/85 backdrop-blur-3xl"
          >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_60%_at_100%_0%,rgba(224,170,67,0.14),transparent_60%)]" />

            <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Logo
                name={site.name}
                line1={site.logo.line1}
                line2={site.logo.line2}
                latin={site.logo.latin}
              />
              <button
                onClick={onClose}
                aria-label={txt.close || "بستن"}
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-white/70 transition hover:border-rose-400/40 hover:text-rose-200"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-5 no-scrollbar">
              <div className="mb-5 grid grid-cols-2 gap-2.5">
                <Link href="/products" onClick={onClose} className="btn-glass !py-3 text-xs">
                  <LayoutGrid className="h-4 w-4 text-gold-300" />
                  {txt.products}
                </Link>
                <Link href="/shop" onClick={onClose} className="btn-glass !py-3 text-xs">
                  <ShoppingBag className="h-4 w-4 text-brand-300" />
                  {txt.shop}
                </Link>
              </div>

              {txt.sectionsTitle && menu.length > 0 && (
                <p className="mb-2.5 px-1 text-[10px] font-semibold tracking-[0.2em] text-white/35">
                  {txt.sectionsTitle}
                </p>
              )}
              <nav className="space-y-1.5">
                {menu.map((item, i) => {
                  const Icon = ICONS[item.icon] ?? Building2;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 26 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.055, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 transition-all duration-400 hover:border-gold-400/35 hover:bg-white/[0.07]"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-gold-300 transition-all duration-500 group-hover:scale-105 group-hover:border-gold-400/45">
                          <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                        </span>
                        <span className="flex-1">
                          <span className="block text-[13px] font-bold text-white">{item.title}</span>
                          {item.desc && (
                            <span className="mt-0.5 block text-[10px] text-white/40">{item.desc}</span>
                          )}
                        </span>
                        <ArrowLeft className="h-4 w-4 text-white/25 transition-all duration-400 group-hover:-translate-x-1 group-hover:text-gold-300" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <Link
                href={isAuthed ? "/account" : "/login"}
                onClick={onClose}
                className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-brand-400/25 bg-brand-500/10 px-4 py-3 text-xs font-semibold text-brand-100 transition hover:bg-brand-500/20"
              >
                <LogIn className="h-4 w-4" />
                {isAuthed ? txt.account : txt.login}
              </Link>

              {(site.phoneFa || site.email || site.address || site.workHours) && (
                <div className="mt-6 space-y-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-[11px] text-white/55">
                  {site.phoneFa && (
                    <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-gold-200">
                      <PhoneCall className="h-4 w-4 text-gold-300" /> {site.phoneFa}
                    </a>
                  )}
                  {site.email && (
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-2.5 hover:text-gold-200"
                    >
                      <Mail className="h-4 w-4 text-gold-300" /> {site.email}
                    </a>
                  )}
                  {site.address && (
                    <p className="flex items-start gap-2.5 leading-6">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" /> {site.address}
                    </p>
                  )}
                  {site.workHours && (
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-gold-300" /> {site.workHours}
                    </p>
                  )}
                </div>
              )}

              {site.socials.length > 0 && (
                <div className="mt-4 flex items-center justify-center gap-2.5 pb-4">
                  {site.socials.map((s) => {
                    const Icon = SOCIAL_ICONS[s.id] ?? MessageCircle;
                    return (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label || s.id}
                        className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition-all duration-400 hover:-translate-y-0.5 hover:border-gold-400/45 hover:text-gold-200"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
