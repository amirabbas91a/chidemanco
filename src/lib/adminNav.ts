/** فهرست بخش‌های پنل مدیریت (بدون وابستگی سروری) */

export type AdminNavItem = {
  href: string;
  label: string;
  icon: string;
  group: "اصلی" | "محصولات" | "محتوا" | "فروش" | "مدیریت";
  superOnly?: boolean;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { href: "/admin", label: "داشبورد", icon: "LayoutDashboard", group: "اصلی" },

  { href: "/admin/products", label: "محصولات", icon: "Package", group: "محصولات" },
  { href: "/admin/categories", label: "دسته‌بندی‌ها", icon: "FolderTree", group: "محصولات" },

  { href: "/admin/projects", label: "پروژه‌ها", icon: "Building2", group: "محتوا" },
  { href: "/admin/posts", label: "وبلاگ", icon: "Newspaper", group: "محتوا" },
  { href: "/admin/catalogs", label: "کاتالوگ‌ها", icon: "FileText", group: "محتوا" },
  { href: "/admin/videos", label: "ویدیوها", icon: "PlayCircle", group: "محتوا" },
  { href: "/admin/services", label: "خدمات", icon: "Wrench", group: "محتوا" },
  { href: "/admin/banners", label: "بنرها", icon: "Image", group: "محتوا" },
  { href: "/admin/contents", label: "متن‌های سایت", icon: "Type", group: "محتوا" },

  { href: "/admin/orders", label: "سفارش‌ها", icon: "ShoppingBag", group: "فروش" },
  { href: "/admin/messages", label: "پیام‌ها", icon: "MessageSquare", group: "فروش" },

  { href: "/admin/users", label: "کاربران و مدیران", icon: "Users", group: "مدیریت" },
];

export const ADMIN_GROUPS: AdminNavItem["group"][] = [
  "اصلی",
  "محصولات",
  "محتوا",
  "فروش",
  "مدیریت",
];
