import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartImage } from "@/components/ui/SmartImage";
import { ORDER_STATUS_LABELS, PAYMENT_LABELS } from "@/lib/site";
import { formatDateTime, formatPrice, toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "سفارش‌های من",
  robots: { index: false, follow: false },
};

export default async function AccountOrdersPage() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return null;

  const orders = await prisma.order
    .findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { items: true },
    })
    .catch(() => []);

  if (orders.length === 0) {
    return (
      <GlassCard className="px-6 py-16 text-center">
        <h2 className="text-base font-black text-white">سفارشی ثبت نشده است</h2>
        <p className="mx-auto mt-3 max-w-md text-[12px] leading-[2.1] text-white/45">
          کالاهای آماده فروش در بخش فروشگاه آنلاین قرار دارند. برای محصولات سفارشی‌سازی شده
          استعلام قیمت به صورت تلفنی انجام می‌شود.
        </p>
        <Link href="/shop" className="btn-primary mt-5">
          رفتن به فروشگاه آنلاین
        </Link>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <GlassCard key={order.id} className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
            <div>
              <span dir="ltr" className="block text-left text-[13.5px] font-black text-white">
                {order.number}
              </span>
              <span className="mt-0.5 block text-[10.5px] text-white/40">
                {formatDateTime(order.createdAt)} — {PAYMENT_LABELS[order.payment] ?? order.payment}
              </span>
            </div>
            <span
              className={
                order.status === "CANCELED" || order.status === "REFUNDED"
                  ? "badge !border-rose-400/30 !bg-rose-500/[0.12] !text-rose-200"
                  : "badge !border-emerald-400/30 !bg-emerald-500/[0.12] !text-emerald-200"
              }
            >
              {ORDER_STATUS_LABELS[order.status] ?? order.status}
            </span>
          </div>

          <ul className="mt-4 space-y-3">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10">
                  <SmartImage src={item.image} alt={item.name} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12px] font-bold text-white">{item.name}</span>
                  <span className="mt-0.5 block text-[10.5px] text-white/40">
                    {toFa(item.quantity)} × {formatPrice(item.price)} تومان
                  </span>
                </span>
                <span className="shrink-0 text-[11.5px] font-bold text-gold-200">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-white/[0.07] pt-4">
            <span className="text-[11px] text-white/40">
              {order.province} — {order.city}، {order.address}
            </span>
            <span className="text-[15px] font-black text-gradient-gold">
              {formatPrice(order.total)}
              <span className="mr-1 text-[10.5px] font-normal text-white/45">تومان</span>
            </span>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
