/**
 * ---------------------------------------------------------------------------
 * داده‌های ساخت‌یافته (Schema.org) برای موتورهای جستجو
 * ---------------------------------------------------------------------------
 * فقط کمکی برای ساخت JSON-LD؛ هیچ متنی از خودش تولید نمی‌کند.
 */

export type ListedItem = { name: string; url: string; image?: string | null };

/** فهرست محصولات یک صفحه — به گوگل می‌گوید این صفحه یک مجموعه محصول است */
export function itemListLd(items: ListedItem[], listName?: string) {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...(listName ? { name: listName } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: it.url,
      ...(it.image ? { image: it.image } : {}),
    })),
  };
}

/** درج امن JSON-LD در صفحه */
export function ldScript(data: unknown | null) {
  return data ? JSON.stringify(data) : null;
}
