import { cn } from "@/lib/utils";

/** پس‌زمینه شفق قطبی سبک و بهینه برای تمام صفحات (بدون blur-3xl متحرک) */
export function Aurora({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none fixed inset-0 -z-50 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-ink-950" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, #101a30 0%, #070a12 48%, #04060b 100%), " +
            "radial-gradient(50% 45% at 88% 8%, rgba(224,170,67,0.14), transparent 70%), " +
            "radial-gradient(48% 45% at 8% 34%, rgba(51,134,252,0.13), transparent 70%), " +
            "radial-gradient(45% 40% at 45% 96%, rgba(180,114,34,0.11), transparent 70%)",
        }}
      />

      {/* توری ظریف */}
      <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(to_left,rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:78px_78px] [mask-image:radial-gradient(circle_at_50%_35%,#000_10%,transparent_72%)]" />
    </div>
  );
}

/** حباب‌های شیشه‌ای تزئینی سبک (بدون backdrop-blur سنگین) */
export function GlassOrbs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute right-[8%] top-[18%] h-24 w-24 rounded-full border border-white/10 bg-white/[0.03]" />
      <div className="absolute left-[12%] top-[52%] h-16 w-16 rounded-full border border-gold-300/20 bg-gold-300/[0.04]" />
      <div className="absolute right-[26%] bottom-[12%] h-32 w-32 rounded-full border border-white/[0.07] bg-white/[0.02]" />
    </div>
  );
}
