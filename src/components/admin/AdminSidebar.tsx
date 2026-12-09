"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Building2,
  ExternalLink,
  FileText,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Newspaper,
  Package,
  PlayCircle,
  ShoppingBag,
  Type,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { LogoutButton } from "@/components/account/LogoutButton";
import { Logo } from "@/components/ui/Logo";
import { ADMIN_GROUPS, ADMIN_NAV } from "@/lib/adminNav";
import { ROLE_LABELS } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  LayoutDashboard,
  Package,
  FolderTree,
  Building2,
  Newspaper,
  FileText,
  PlayCircle,
  Wrench,
  Image: ImageIcon,
  Type,
  ShoppingBag,
  MessageSquare,
  Users,
};

export function AdminSidebar({
  fullName,
  role,
}: {
  fullName: string;
  role: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="space-y-5">
      {ADMIN_GROUPS.map((group) => {
        const items = ADMIN_NAV.filter((i) => i.group === group);
        if (items.length === 0) return null;
        return (
          <div key={group}>
            <p className="px-3 pb-2 text-[10px] font-bold tracking-wide text-white/25">{group}</p>
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = ICONS[item.icon] ?? LayoutDashboard;
                const active =
                  item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-[12px] font-bold transition",
                        active
                          ? "border-gold-400/35 bg-gold-400/10 text-gold-100"
                          : "border-transparent text-white/55 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );

  const panel = (
    <div className="flex h-full flex-col gap-6 p-5">
      <Logo />
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
        <p className="text-[12px] font-black text-white">{fullName}</p>
        <p className="mt-0.5 text-[10.5px] text-gold-200/80">{ROLE_LABELS[role] ?? role}</p>
      </div>

      <div className="-mx-1 flex-1 overflow-y-auto px-1 no-scrollbar">{nav}</div>

      <div className="space-y-2 border-t border-white/[0.07] pt-4">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[11.5px] font-bold text-white/60 transition hover:text-gold-200"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          مشاهده سایت
        </Link>
        <LogoutButton className="btn-glass w-full justify-center" />
      </div>
    </div>
  );

  return (
    <>
      {/* دکمه منو در موبایل */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="glass fixed bottom-5 left-5 z-[70] inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-[12px] font-bold text-white lg:hidden"
      >
        <Menu className="h-4 w-4" />
        بخش‌ها
      </button>

      {/* سایدبار دسکتاپ */}
      <aside className="glass sticky top-4 hidden h-[calc(100vh-2rem)] w-[16.5rem] shrink-0 rounded-[1.4rem] lg:block">
        {panel}
      </aside>

      {/* کشوی موبایل */}
      {open && (
        <div className="fixed inset-0 z-[90] lg:hidden">
          <button
            type="button"
            aria-label="بستن"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink-950/80 backdrop-blur-lg"
          />
          <aside className="glass-strong absolute inset-y-0 right-0 w-[17rem] max-w-[85vw]">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute left-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-white/60"
              aria-label="بستن منو"
            >
              <X className="h-4 w-4" />
            </button>
            {panel}
          </aside>
        </div>
      )}
    </>
  );
}
