/**
 * ---------------------------------------------------------------------------
 * لایه دسترسی به متن‌های سایت
 * ---------------------------------------------------------------------------
 * فقط در کامپوننت‌های سرور استفاده شود (به Prisma وابسته است).
 *
 * منطق مقدار:
 *   ۱) اگر ردیفی برای کلید در جدول Content باشد → همان مقدار (حتی رشته خالی)
 *   ۲) در غیر این صورت → مقدار پیش‌فرض فهرست متن‌ها
 * بنابراین با ذخیره مقدار خالی، متن از سایت حذف می‌شود («سایت فلت»).
 */

import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { CONTENT_DEFAULTS, CONTENT_GROUP_OF } from "@/lib/contentRegistry";
import { toEn } from "@/lib/utils";
import { telHrefClient } from "@/lib/phone";
import { SITE } from "@/lib/site";

export type TextMap = Record<string, string>;
/** خواندن یک متن با کلید */
export type T = (key: string, fallback?: string) => string;

/* ------------------------------ خواندن خام ------------------------------- */

let textsCache: { data: TextMap; expiresAt: number } | null = null;
const TEXTS_TTL_MS = 60_000;

/** همه ردیف‌های Content در یک درخواست با کش کوتاه‌مدت حافظه برای کاهش کوئری به DB */
export const getStoredTexts = cache(async (): Promise<TextMap> => {
  const now = Date.now();
  if (textsCache && textsCache.expiresAt > now) {
    return textsCache.data;
  }
  try {
    const rows = await prisma.content.findMany({ select: { key: true, value: true } });
    const data = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    textsCache = { data, expiresAt: now + TEXTS_TTL_MS };
    return data;
  } catch {
    return textsCache?.data ?? {};
  }
});

/** ساخت تابع خواننده متن از روی نگاشت ذخیره‌شده */
export function makeT(stored: TextMap): T {
  return (key, fallback) => {
    const v = stored[key];
    if (v !== undefined) return v;
    return CONTENT_DEFAULTS[key] ?? fallback ?? "";
  };
}

/** تابع خواندن متن‌ها؛ در کامپوننت‌های سرور: `const t = await getT()` */
export const getT = cache(async (): Promise<T> => makeT(await getStoredTexts()));

/**
 * برداشتن یک زیرمجموعه از متن‌ها برای ارسال به کامپوننت‌های کلاینت.
 * پیشوند از کلیدها حذف می‌شود: `pick(t, "header.")` → `{ products, shop, … }`
 */
export function pick(t: T, prefix: string): TextMap {
  const out: TextMap = {};
  for (const key of Object.keys(CONTENT_DEFAULTS)) {
    if (key.startsWith(prefix)) out[key.slice(prefix.length)] = t(key);
  }
  return out;
}

/** برداشتن چند کلید مشخص (کلید کامل حفظ می‌شود) */
export function pickKeys(t: T, keys: string[]): TextMap {
  return Object.fromEntries(keys.map((k) => [k, t(k)]));
}

/** آیا این گروه از متن‌ها کاملاً خالی است؟ (برای پنهان کردن بخش‌ها) */
export function isBlank(...values: (string | null | undefined)[]): boolean {
  return values.every((v) => !v || v.trim().length === 0);
}

/* --------------------------- اطلاعات پایه سایت --------------------------- */

export type SocialLink = { id: string; label: string; url: string };

export type SiteInfo = {
  name: string;
  short: string;
  title: string;
  description: string;
  keywords: string[];
  url: string;
  domain: string;
  phone: string;
  phoneFa: string;
  phoneHref: string;
  mobile: string;
  mobileFa: string;
  mobileHref: string;
  email: string;
  address: string;
  workHours: string;
  mapEmbed: string;
  logo: { line1: string; line2: string; latin: string };
  socials: SocialLink[];
};

/** تبدیل شماره تلفن به قالب لینک tel: با پیش‌شماره ایران */
export function telHref(raw: string): string {
  return telHrefClient(raw);
}

const SOCIAL_IDS = ["instagram", "telegram", "whatsapp", "linkedin", "aparat"] as const;

/** اطلاعات برند و تماس، با اولویت مقادیر ذخیره‌شده در پنل مدیریت */
export const getSiteInfo = cache(async (): Promise<SiteInfo> => {
  const t = await getT();

  const phone = toEn(t("contact.phone"));
  const mobile = toEn(t("contact.mobile"));
  const keywords = t("seo.keywords")
    .split(/[,،\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    name: t("brand.name"),
    short: t("brand.short"),
    title: t("seo.title"),
    description: t("seo.description"),
    keywords,
    url: SITE.url,
    domain: SITE.domain,
    phone,
    phoneFa: t("contact.phoneFa"),
    phoneHref: telHref(phone),
    mobile,
    mobileFa: t("contact.mobileFa"),
    mobileHref: telHref(mobile),
    email: t("contact.email"),
    address: t("contact.address"),
    workHours: t("contact.workHours"),
    mapEmbed: t("contact.mapEmbed"),
    logo: {
      line1: t("brand.logoLine1"),
      line2: t("brand.logoLine2"),
      latin: t("brand.logoLatin"),
    },
    socials: SOCIAL_IDS.map((id) => ({
      id,
      label: t(`social.${id}.label`),
      url: t(`social.${id}`),
    })).filter((s) => s.url.trim().length > 0),
  };
});

/* ------------------------------ منوی سایت ------------------------------- */

export type MenuItem = { id: string; title: string; desc: string; href: string; icon: string };

/** آیتم‌های ثابت منو؛ عنوان و توضیح از پنل مدیریت خوانده می‌شود */
const MENU_BASE = [
  { id: "projects", href: "/projects", icon: "Building2" },
  { id: "catalog", href: "/catalog", icon: "BookOpen" },
  { id: "blog", href: "/blog", icon: "Newspaper" },
  { id: "videos", href: "/videos", icon: "PlayCircle" },
  { id: "services", href: "/services", icon: "Wrench" },
  { id: "contact", href: "/contact", icon: "PhoneCall" },
] as const;

/** منوی سایت؛ آیتم‌هایی که عنوانشان خالی شده حذف می‌شوند */
export const getMenu = cache(async (): Promise<MenuItem[]> => {
  const t = await getT();
  return MENU_BASE.map((m) => ({
    id: m.id,
    href: m.href,
    icon: m.icon,
    title: t(`menu.${m.id}.title`),
    desc: t(`menu.${m.id}.desc`),
  })).filter((m) => m.title.trim().length > 0);
});

/* --------------------------- ابزار پنل مدیریت --------------------------- */

/** گروه پیش‌فرض یک کلید (برای ستون group هنگام ذخیره) */
export function groupOf(key: string): string {
  return CONTENT_GROUP_OF[key] ?? "general";
}
