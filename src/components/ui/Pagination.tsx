import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn, toFa } from "@/lib/utils";

export function Pagination({
  page,
  pages,
  basePath,
  query = {},
}: {
  page: number;
  pages: number;
  basePath: string;
  query?: Record<string, string | undefined>;
}) {
  if (pages <= 1) return null;

  const build = (p: number) => {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const items: (number | "…")[] = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) items.push(i);
    else if (items[items.length - 1] !== "…") items.push("…");
  }

  return (
    <nav aria-label="صفحه‌بندی" className="mt-12 flex items-center justify-center gap-2">
      <Link
        href={build(Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition hover:border-gold-400/40 hover:text-gold-200",
          page === 1 && "pointer-events-none opacity-30"
        )}
        aria-label="صفحه قبل"
      >
        <ChevronRight className="h-4 w-4" />
      </Link>

      {items.map((it, idx) =>
        it === "…" ? (
          <span key={`gap-${idx}`} className="px-1 text-white/30">…</span>
        ) : (
          <Link
            key={it}
            href={build(it)}
            className={cn(
              "grid h-10 min-w-10 place-items-center rounded-xl px-3 text-[12.5px] font-bold transition",
              it === page
                ? "border border-gold-400/50 bg-gold-400/15 text-gold-100"
                : "border border-white/10 bg-white/[0.04] text-white/60 hover:border-gold-400/40 hover:text-gold-200"
            )}
          >
            {toFa(it)}
          </Link>
        )
      )}

      <Link
        href={build(Math.min(pages, page + 1))}
        aria-disabled={page === pages}
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition hover:border-gold-400/40 hover:text-gold-200",
          page === pages && "pointer-events-none opacity-30"
        )}
        aria-label="صفحه بعد"
      >
        <ChevronLeft className="h-4 w-4" />
      </Link>
    </nav>
  );
}
