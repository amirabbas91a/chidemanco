/** تنظیمات ثابت برند — قابل بازنویسی از طریق مدل Content در پنل مدیریت */
export const SITE = {
  name: "مبلمان اداری چیدمان",
  shortName: "چیدمان",
  title: "مبلمان اداری چیدمان | شماره تلفن: ۰۲۱۸۸۲۱۲۳۰۳",
  description:
    "طراحی، تولید و اجرای مبلمان اداری لوکس؛ پارتیشن اداری، میز اداری، کمد و فایلینگ، صندلی و مبل اداری. مشاوره و بازدید رایگان — ۰۲۱۸۸۲۱۲۳۰۳",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://chidemanco.com",
  domain: "chidemanco.com",
  phone: "02188212303",
  phoneFa: "۰۲۱۸۸۲۱۲۳۰۳",
  phoneHref: "tel:+982188212303",
  mobile: "09121234567",
  mobileFa: "۰۹۱۲۱۲۳۴۵۶۷",
  email: "info@chidemanco.com",
  address: "تهران، خیابان ولیعصر، بالاتر از میدان ونک، برج تجاری چیدمان، طبقه ۵",
  workHours: "شنبه تا چهارشنبه ۹ الی ۱۸ — پنجشنبه ۹ الی ۱۴",
  instagram: "https://instagram.com/chidemanco",
  whatsapp: "https://wa.me/989121234567",
  telegram: "https://t.me/chidemanco",
  linkedin: "https://linkedin.com/company/chidemanco",
  aparat: "https://aparat.com/chidemanco",
  mapEmbed:
    "https://maps.google.com/maps?q=tehran%20vanak&t=&z=14&ie=UTF8&iwloc=&output=embed",
} as const;

export const NAV_MENU = [
  { title: "پروژه ها", href: "/projects", icon: "Building2", desc: "نمونه‌کارهای اجرا شده" },
  { title: "کاتالوگ", href: "/catalog", icon: "BookOpen", desc: "دانلود کاتالوگ محصولات" },
  { title: "وبلاگ", href: "/blog", icon: "Newspaper", desc: "مقالات تخصصی دکوراسیون" },
  { title: "ویدیو", href: "/videos", icon: "PlayCircle", desc: "ویدیوهای معرفی و اجرا" },
  { title: "خدمات", href: "/services", icon: "Wrench", desc: "طراحی، تولید و نصب" },
  { title: "تماس با ما", href: "/contact", icon: "PhoneCall", desc: "راه‌های ارتباطی" },
] as const;

export const SHIPPING_FLAT = 0;

export const PROVINCES = [
  "تهران", "البرز", "اصفهان", "فارس", "خراسان رضوی", "آذربایجان شرقی",
  "آذربایجان غربی", "اردبیل", "بوشهر", "چهارمحال و بختیاری", "خوزستان",
  "زنجان", "سمنان", "سیستان و بلوچستان", "قزوین", "قم", "کردستان",
  "کرمان", "کرمانشاه", "گلستان", "گیلان", "لرستان", "مازندران", "مرکزی",
  "هرمزگان", "همدان", "یزد", "ایلام", "بختیاری", "خراسان جنوبی",
  "خراسان شمالی", "کهگیلویه و بویراحمد",
];

export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING: "در انتظار بررسی",
  CONFIRMED: "تایید شده",
  PROCESSING: "در حال آماده‌سازی",
  SHIPPED: "ارسال شده",
  DELIVERED: "تحویل داده شده",
  CANCELED: "لغو شده",
  REFUNDED: "مرجوع شده",
};

export const PAYMENT_LABELS: Record<string, string> = {
  ONLINE: "پرداخت آنلاین",
  TRANSFER: "کارت به کارت / واریز",
  CASH_ON_DELIVERY: "پرداخت در محل",
};

export const ROLE_LABELS: Record<string, string> = {
  USER: "کاربر",
  EDITOR: "نویسنده",
  ADMIN: "مدیر",
  SUPER_ADMIN: "مدیر ارشد",
};
