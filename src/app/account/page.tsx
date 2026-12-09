import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PackageSearch, ShoppingBag, Wallet } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { GlassCard } from "@/components/ui/GlassCard";
import { ORDER_STATUS_LABELS } from "@/lib/site";
import { formatDate, formatPrice, toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "پیشخوان حساب کاربری",
  robots: { index: false, follow: false },
};

export default async function AccountHomePage() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return null;

  const orders = await prisma.order
    .findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, number: true, status: true, total: true, createdAt: true, _count: { select: { items: true } } },
    })
    .catch(() => []);

  const stats = await prisma.order
    .aggregate({ where: { userId: user.id }, _count: { _all: true }, _sum: { total: true } })
    .catch(() => null);

  const cards = [
    { title: "تعداد سفارش‌ها", value: `${toFa(stats?._count?._all ?? 0)} سفارش`, Icon: ShoppingBag },
    { title: "مجموع خرید", value: `${formatPrice(stats?._sum?.total ?? 0)} تومان`, Icon: Wallet },
    { title: "پیگیری مرسوله", value: "با شماره سفارش", Icon: PackageSearch },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map(({ title, value, Icon }) => (
          <GlassCard key={title} className="p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold-400/25 bg-gold-400/[0.08] text-gold-300">
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </span>
            <p className="mt-3.5 text-[11px] text-white/40">{title}</p>
            <p className="mt-1 text-[15px] font-black text-white">{value}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-5 md:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2.5 text-[14px] font-bold text-white">
            <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
            آخرین سفارش‌ها
          </h2>
          <Link
            href="/account/orders"
            className="group inline-flex items-center gap-1.5 text-[11.5px] text-gold-300 hover:text-gold-200"
          >
            همه سفارش‌ها
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-[12.5px] text-white/45">هنوز سفارشی ثبت نکرده‌اید.</p>
            <Link href="/shop" className="btn-primary mt-4">
              مشاهده فروشگاه آنلاین
            </Link>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {orders.map((o) => (
              <li
                key={o.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3.5"
              >
                <span>
                  <span dir="ltr" className="block text-left text-[12.5px] font-bold text-white">
                    {o.number}
                  </span>
                  <span className="mt-0.5 block text-[10.5px] text-white/40">
                    {formatDate(o.createdAt)} — {toFa(o._count.items)} قلم
                  </span>
                </span>
                <span className="badge-gold">{ORDER_STATUS_LABELS[o.status] ?? o.status}</span>
                <span className="text-[12.5px] font-black text-gold-200">
                  {formatPrice(o.total)} تومان
                </span>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}
