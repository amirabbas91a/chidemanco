/**
 * درخت دسته‌بندی رسمی محصولات — منبع اصلی برای seed و همچنین
 * حالت جایگزین (fallback) در صورت عدم دسترسی به پایگاه داده.
 */
export type TaxonomyNode = {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  children: { name: string; slug: string; image?: string }[];
};

export const PRODUCT_TAXONOMY: TaxonomyNode[] = [
  {
    name: "پارتیشن اداری",
    slug: "office-partition",
    description:
      "جداکننده‌های مدرن فضای اداری با شیشه، آلومینیوم و ام دی اف؛ عایق صدا و با نورگیری بالا.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    children: [
      { name: "پارتیشن شیشه ای فریم لس", slug: "frameless-glass-partition" },      { name: "پارتیشن دوجداره آلومینیوم و شیشه ای", slug: "aluminum-glass-double-partition" },
      { name: "پارتیشن دوجداره ام دی اف و شیشه", slug: "mdf-glass-double-partition" },
      { name: "دیوارکوب", slug: "wall-panel" },
    ],
  },
  {
    name: "میز اداری",
    slug: "office-desk",
    description:
      "میزهای مدیریت، کارشناسی، کنفرانس و کارگروهی با طراحی ارگونومیک و متریال درجه یک.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    children: [
      { name: "میز مدیریت", slug: "manager-desk" },
      { name: "میز کارشناسی", slug: "expert-desk" },
      { name: "میز کنفرانس", slug: "conference-table" },
      { name: "میز کارگروهی", slug: "workgroup-desk" },
      { name: "میز کانتر و گیشه", slug: "counter-desk" },
    ],
  },
  {
    name: "کمد و فایلینگ",
    slug: "cabinet-filing",
    description: "سیستم‌های بایگانی و نگهداری اسناد؛ کمد اداری، فایل، شلف فلزی، لاکر و بوفه.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    children: [
      { name: "کمد اداری", slug: "office-cabinet" },
      { name: "فایلینگ", slug: "filing" },
      { name: "شلف فلزی", slug: "metal-shelf" },
      { name: "لاکر", slug: "locker" },
      { name: "بوفه اداری", slug: "office-buffet" },
    ],
  },
  {
    name: "صندلی و مبل اداری",
    slug: "chair-sofa",
    description:
      "صندلی‌های ارگونومیک مدیریتی، کنفرانس، کارشناسی و انتظار همراه با مبلمان و کاناپه اداری.",
    image:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=1200&q=80",
    children: [
      { name: "صندلی مدیریت", slug: "manager-chair" },
      { name: "صندلی کنفرانس", slug: "conference-chair" },
      { name: "صندلی کارشناسی", slug: "expert-chair" },
      { name: "صندلی انتظار", slug: "waiting-chair" },
      { name: "صندلی آموزشی", slug: "training-chair" },
      { name: "صندلی تک نفره", slug: "single-chair" },
      { name: "مبل اداری یک نفره", slug: "office-sofa-single" },
      { name: "مبل اداری دو نفره", slug: "office-sofa-double" },
      { name: "مبل انتظار", slug: "waiting-sofa" },
      { name: "کاناپه", slug: "canape" },
    ],
  },
];

/** دسته‌بندی‌های فروشگاه آنلاین (اقلام قابل خرید مستقیم) */
export const SHOP_TAXONOMY: TaxonomyNode[] = [
  {
    name: "صندلی اداری",
    slug: "shop-chairs",
    description: "انواع صندلی اداری آماده ارسال با قیمت مشخص.",
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1200&q=80",
    children: [
      { name: "صندلی مدیریتی فروشگاه", slug: "shop-manager-chair" },
      { name: "صندلی کارمندی فروشگاه", slug: "shop-staff-chair" },
      { name: "صندلی کنفرانسی فروشگاه", slug: "shop-conference-chair" },
    ],
  },
  {
    name: "میز تک نفره",
    slug: "shop-desks",
    description: "میزهای تک نفره و کارمندی آماده تحویل فوری.",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80",
    children: [
      { name: "میز کارمندی فروشگاه", slug: "shop-staff-desk" },
      { name: "میز کامپیوتر", slug: "shop-computer-desk" },
    ],
  },
  {
    name: "کمد و فایل",
    slug: "shop-storage",
    description: "فایل‌های اداری، کمد جمع‌وجور و لاکر آماده ارسال.",
    image:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
    children: [
      { name: "فایل ۳ کشو", slug: "shop-file-3drawer" },
      { name: "کمد جمع و جور", slug: "shop-compact-cabinet" },
    ],
  },
];
