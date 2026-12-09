import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTENT_DEFAULTS } from "@/lib/contentRegistry";
import { LogoMark } from "@/components/ui/LogoMark";

/**
 * لوگوی سایت — سه بخش نوشتاری آن از «متن‌های سایت» قابل ویرایش است.
 * اگر مقداری ارسال نشود، از مقدار پیش‌فرض فهرست متن‌ها استفاده می‌شود.
 */
export function Logo({
  className,
  compact = false,
  line1,
  line2,
  latin,
  name,
}: {
  className?: string;
  compact?: boolean;
  line1?: string;
  line2?: string;
  latin?: string;
  name?: string;
}) {
  const l1 = line1 ?? CONTENT_DEFAULTS["brand.logoLine1"];
  const l2 = line2 ?? CONTENT_DEFAULTS["brand.logoLine2"];
  const lt = latin ?? CONTENT_DEFAULTS["brand.logoLatin"];
  const brand = name ?? CONTENT_DEFAULTS["brand.name"];
  const hasText = [l1, l2, lt].some((v) => v && v.trim().length > 0);

  return (
    <Link
      href="/"
      aria-label={brand ? `${brand} — صفحه اصلی` : "صفحه اصلی"}
      className={cn("group flex items-center gap-3", className)}
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl transition-all duration-500 group-hover:border-gold-400/60 sm:h-11 sm:w-11">
        <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,212,1,0.18),transparent_60%,rgba(84,125,123,0.22))] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
        <LogoMark className="relative h-[22px] w-[22px] transition-transform duration-500 group-hover:scale-105" />
      </span>

      {!compact && hasText && (
        <span className="flex flex-col leading-none">
          {(l1 || l2) && (
            <span className="text-[15px] font-black tracking-tight text-white">
              {l1} {l2 && <span className="text-gradient-gold">{l2}</span>}
            </span>
          )}
          {lt && (
            <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-white/40">
              {lt}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
