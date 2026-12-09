import Link from "next/link";
import { cn } from "@/lib/utils";
import type { NavCategory } from "@/lib/types";

const CATALOG_SORTS = [
  { key: "", label: "جدیدترین" },
  { key: "name", label: "الفبا" },
  { key: "popular", label: "پربازدید" },
];

const SHOP_SORTS = [
  { key: "", label: "جدیدترین" },
  { key: "cheap", label: "ارزان‌ترین" },
  { key: "expensive", label: "گران‌ترین" },
  { key: "popular", label: "پربازدید" },
];

export function FilterBar({
  basePath,
  categories,
  activeSlug,
  sort,
  isShop = false,
}: {
  basePath: string;
  categories: NavCategory[];
  activeSlug?: string;
  sort?: string;
  isShop?: boolean;
}) {
  const sorts = isShop ? SHOP_SORTS : CATALOG_SORTS;
  const currentPath = activeSlug ? `${basePath}/c/${activeSlug}` : basePath;

  return (
    <div className="mt-10 space-y-4">
      <div className="glass flex flex-wrap items-center gap-2 rounded-2xl p-3">
        <Link href={basePath} className={cn("chip", !activeSlug && "chip-active")}>
          همه محصولات
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`${basePath}/c/${c.slug}`}
            className={cn("chip", activeSlug === c.slug && "chip-active")}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="px-1 text-[11px] text-white/35">ترتیب نمایش:</span>
        {sorts.map((s) => (
          <Link
            key={s.key || "default"}
            href={s.key ? `${currentPath}?sort=${s.key}` : currentPath}
            className={cn(
              "rounded-xl border px-3.5 py-1.5 text-[11px] transition-all duration-400",
              (sort ?? "") === s.key
                ? "border-gold-400/50 bg-gold-400/[0.12] text-gold-100"
                : "border-white/[0.08] bg-white/[0.03] text-white/50 hover:border-gold-400/35 hover:text-white"
            )}
          >
            {s.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SubcategoryPills({
  basePath,
  items,
}: {
  basePath: string;
  items: { id: string; name: string; slug: string }[];
}) {
  if (items.length === 0) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {items.map((c) => (
        <Link key={c.id} href={`${basePath}/c/${c.slug}`} className="chip">
          {c.name}
        </Link>
      ))}
    </div>
  );
}
