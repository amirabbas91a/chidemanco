import { cn } from "@/lib/utils";

/**
 * نشان (آیکون) برند چیدمان — برگرفته از فایل لوگوی رسمی.
 * رنگ از `currentColor` می‌آید تا در جای‌های مختلف قابل تنظیم باشد.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 111.05 111.05"
      className={cn("text-[#FFD401]", className)}
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 38.78h49.94v11.16H0Z" />
      <path d="M0 0h49.94v11.17H0Z" />
      <path d="M38.78 5.02h11.16v44.92H38.78Z" />
      <path d="M0 99.88h49.94v11.17H0Z" />
      <path d="M0 61.11h49.94v11.16H0Z" />
      <path d="M38.78 66.13h11.16v44.92H38.78Z" />
      <path d="M99.88 61.11h11.17v49.94H99.88Z" />
      <path d="M61.11 61.11h11.16v49.94H61.11Z" />
      <path d="M66.13 61.11h44.92v11.16H66.13Z" />
      <path d="M61.11 0h11.16v49.94H61.11Z" />
      <path d="M99.89 0h11.16v49.94H99.89Z" />
      <path d="M61.11 38.78h44.92v11.16H61.11Z" />
    </svg>
  );
}
