"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MapPin, PackageSearch, ShieldCheck, User } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/account", title: "پیشخوان", Icon: LayoutDashboard },
  { href: "/account/orders", title: "سفارش‌های من", Icon: PackageSearch },
  { href: "/account/profile", title: "اطلاعات حساب", Icon: User },
  { href: "/track", title: "پیگیری سفارش", Icon: MapPin },
];

export function AccountNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();

  return (
    <nav className="glass rounded-[1.6rem] p-2.5">
      <ul className="space-y-1">
        {LINKS.map(({ href, title, Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-[12.5px] transition-all duration-400 ease-luxe",
                  active
                    ? "border border-gold-400/40 bg-gold-400/[0.1] text-gold-100"
                    : "border border-transparent text-white/60 hover:bg-white/[0.05] hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                {title}
              </Link>
            </li>
          );
        })}
        {isAdmin && (
          <li>
            <Link
              href="/admin"
              className="flex items-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-3 text-[12.5px] text-emerald-200 transition hover:bg-emerald-500/[0.14]"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.7} />
              پنل مدیریت
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
