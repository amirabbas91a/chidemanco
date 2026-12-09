import { ListChecks } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { toFa } from "@/lib/utils";

export type SpecRow = { id: string; key: string; value: string };

/** جدول مشخصات فنی — دقیقاً همان مقادیری که مدیر در پنل وارد کرده است */
export function SpecTable({
  specs,
  extra = [],
  title = "مشخصات فنی محصول",
}: {
  specs: SpecRow[];
  extra?: { key: string; value: string | null | undefined }[];
  title?: string;
}) {
  const rows = [
    ...specs.map((s) => ({ key: s.key, value: s.value })),
    ...extra.filter((e) => e.value && String(e.value).trim().length > 0).map((e) => ({
      key: e.key,
      value: String(e.value),
    })),
  ];

  if (rows.length === 0) return null;

  return (
    <GlassCard className="overflow-hidden">
      <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-5 py-4">
        <ListChecks className="h-4 w-4 text-gold-300" />
        <h2 className="text-[13.5px] font-bold text-white">{title}</h2>
        <span className="badge !py-0.5 !text-[10px]">{toFa(rows.length)} مورد</span>
      </div>

      <dl className="divide-y divide-white/[0.055]">
        {rows.map((row, i) => (
          <div
            key={`${row.key}-${i}`}
            className="flex flex-col gap-1 px-5 py-3.5 transition-colors hover:bg-white/[0.025] sm:flex-row sm:items-center sm:gap-4"
          >
            <dt className="w-full text-[11.5px] text-white/40 sm:w-48 sm:shrink-0">{row.key}</dt>
            <dd className="text-[12.5px] leading-[2] text-white/80">{toFa(row.value)}</dd>
          </div>
        ))}
      </dl>
    </GlassCard>
  );
}
