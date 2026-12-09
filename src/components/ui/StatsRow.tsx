import { getT } from "@/lib/content";

/**
 * ردیف آمار برند در سرصفحه صفحات داخلی.
 * مقدارها از گروه «آمار برند» در پنل مدیریت خوانده می‌شود؛
 * هر آماری که عدد و عنوانش خالی باشد نمایش داده نمی‌شود.
 */
export async function StatsRow({ className = "" }: { className?: string }) {
  const t = await getT();

  const items = [1, 2, 3, 4]
    .map((n) => ({
      value: t(`stats.item${n}.value`),
      label: t(`stats.item${n}.label`),
    }))
    .filter((s) => s.value.trim().length > 0 || s.label.trim().length > 0);

  if (items.length === 0) return null;

  return (
    <div className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {items.map((s, i) => (
        <div key={`${s.label}-${i}`} className="glass-soft rounded-2xl px-4 py-3.5 text-center">
          {s.value && (
            <span className="block text-xl font-black text-gradient-gold">{s.value}</span>
          )}
          {s.label && <span className="mt-1 block text-[10.5px] text-white/45">{s.label}</span>}
        </div>
      ))}
    </div>
  );
}
