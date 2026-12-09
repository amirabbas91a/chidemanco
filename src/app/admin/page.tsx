import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  FolderTree,
  MessageSquare,
  Newspaper,
  Package,
  Plus,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { getAdminRecent, getAdminStats } from "@/lib/adminStats";
import { ORDER_STATUS_LABELS } from "@/lib/site";
import { formatDate, formatPrice, toFa } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [stats, recent] = await Promise.all([getAdminStats(), getAdminRecent()]);

  const cards = [
    {
      href: "/admin/products",
      Icon: Package,
      label: "محصولات",
      value: toFa(stats.products),
      note: `${toFa(stats.catalogProducts)} کاتالوگ · ${toFa(stats.shopProducts)} فروشگاهی`,
    },
    {
      href: "/admin/orders",
      Icon: ShoppingBag,
      label: "سفارش‌ها",
      value: toFa(stats.orders),
      note: `${toFa(stats.pendingOrders)} سفارش در انتظار بررسی`,
    },
    {
      href: "/admin/orders",
      Icon: Wallet,
      label: "فروش پرداخت‌شده",
      value: formatPrice(stats.revenue),
      note: "تومان — مجموع سفارش‌های پرداخت شده",
    },
    {
      href: "/admin/messages",
      Icon: MessageSquare,
      label: "پیام‌های تماس",
      value: toFa(stats.messages),
      note: `${toFa(stats.unreadMessages)} پیام خوانده‌نشده`,
    },
    {
      href: "/admin/categories",
      Icon: FolderTree,
      label: "دسته‌بندی‌ها",
      value: toFa(stats.categories),
      note: "ساختار محصولات و فروشگاه",
    },
    {
      href: "/admin/users",
      Icon: Users,
      label: "کاربران",
      value: toFa(stats.users),
      note: "کاربران و مدیران سایت",
    },
    {
      href: "/admin/posts",
      Icon: Newspaper,
      label: "مقالات",
      value: toFa(stats.posts),
      note: "محتوای وبلاگ",
    },
    {
      href: "/admin/projects",
      Icon: Building2,
      label: "پروژه‌ها",
      value: toFa(stats.projects),
      note: "نمونه‌کارهای اجرا شده",
    },
  ];

  const quick = [
    { href: "/admin/products", label: "افزودن محصول" },
    { href: "/admin/projects", label: "افزودن پروژه" },
    { href: "/admin/posts", label: "نوشتن مقاله" },
    { href: "/admin/catalogs", label: "بارگذاری کاتالوگ" },
    { href: "/admin/contents", label: "ویرایش متن‌های سایت" },
  ];

  return (
    <div className="space-y-6">
      <header className="glass rounded-[1.4rem] p-6">
        <h1 className="text-[19px] font-black text-white sm:text-[22px]">
          <span className="text-gradient-gold">پنل مدیریت</span> مبلمان اداری چیدمان
        </h1>
        <p className="mt-2 max-w-2xl text-[12px] leading-[2] text-white/45">
          از این بخش تمام محتوای سایت، محصولات کاتالوگ و فروشگاه، سفارش‌ها و کاربران را مدیریت کنید.
          محصولات «کاتالوگ» همیشه بدون قیمت و با دکمه «تماس بگیرید» منتشر می‌شوند.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {quick.map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[11.5px] font-bold text-white/65 transition hover:border-gold-400/40 hover:text-gold-200"
            >
              <Plus className="h-3.5 w-3.5" />
              {q.label}
            </Link>
          ))}
        </div>
      </header>

      {!stats.ready && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-4 text-[11.5px] leading-[2] text-amber-100">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            اتصال به پایگاه داده برقرار نیست. مقدار <code dir="ltr">DATABASE_URL</code> را تنظیم و
            دستور <code dir="ltr">npx prisma migrate deploy</code> را اجرا کنید تا آمار و مدیریت
            داده‌ها فعال شود.
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label + c.href}
            href={c.href}
            className="glass group rounded-[1.3rem] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-gold-400/30"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold-400/25 bg-gold-400/10 text-gold-200">
              <c.Icon className="h-4 w-4" strokeWidth={1.7} />
            </span>
            <p className="mt-4 text-[11px] text-white/40">{c.label}</p>
            <p className="mt-1 text-[20px] font-black text-white">{c.value}</p>
            <p className="mt-1.5 text-[10.5px] text-white/35">{c.note}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="glass rounded-[1.4rem] p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[13.5px] font-black text-white">آخرین سفارش‌ها</h2>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-gold-200/80 transition hover:text-gold-100"
            >
              همه سفارش‌ها
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recent.orders.length === 0 ? (
            <p className="py-10 text-center text-[11.5px] text-white/35">سفارشی ثبت نشده است</p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {recent.orders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-bold text-white/85">{o.fullName}</p>
                    <p className="mt-0.5 text-[10.5px] text-white/35" dir="ltr">
                      {o.number} · {formatDate(o.createdAt)}
                    </p>
                  </div>
                  <div className="shrink-0 text-left">
                    <p className="text-[11.5px] font-bold text-gold-200">{formatPrice(o.total)}</p>
                    <p className="mt-0.5 text-[10px] text-white/40">
                      {ORDER_STATUS_LABELS[o.status] ?? o.status}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass rounded-[1.4rem] p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[13.5px] font-black text-white">آخرین پیام‌ها</h2>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-gold-200/80 transition hover:text-gold-100"
            >
              همه پیام‌ها
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recent.messages.length === 0 ? (
            <p className="py-10 text-center text-[11.5px] text-white/35">پیامی دریافت نشده است</p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {recent.messages.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-bold text-white/85">{m.name}</p>
                    <p className="mt-0.5 truncate text-[10.5px] text-white/35">
                      {m.subject ?? "بدون موضوع"} · {formatDate(m.createdAt)}
                    </p>
                  </div>
                  {!m.read && (
                    <span className="shrink-0 rounded-lg border border-gold-400/30 bg-gold-400/10 px-2 py-0.5 text-[10px] text-gold-100">
                      جدید
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
