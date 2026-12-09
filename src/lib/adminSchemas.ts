import { z } from "zod";
import { IR_MOBILE_REGEX, normalizePhone } from "./utils";

/** ---------- سازنده‌های کمکی ---------- */
export const optText = (max = 500) =>
  z.preprocess(
    (v) => (v === "" || v === undefined || v === null ? null : v),
    z.string().trim().max(max).nullable()
  );

export const optInt = (max = 9_999_999_999) =>
  z.preprocess(
    (v) => (v === "" || v === undefined || v === null ? null : v),
    z.coerce.number().int().min(0).max(max).nullable()
  );

const int0 = (def = 0) => z.coerce.number().int().default(def);
const strArray = (max = 120) => z.array(z.string().trim().min(1).max(max)).max(60).default([]);
const title = (max = 200) => z.string().trim().min(2, "عنوان را وارد کنید").max(max);
const bool = (def = false) => z.boolean().default(def);

/** ---------- محصول ---------- */
export const adminProductSchema = z.object({
  name: title(220),
  slug: optText(220),
  code: optText(60),
  type: z.enum(["CATALOG", "SHOP"]).default("CATALOG"),
  shortDesc: optText(400),
  description: optText(20000),
  price: optInt(),
  oldPrice: optInt(),
  stock: int0(0),
  unit: z.string().trim().min(1).max(30).default("عدد"),
  callForPrice: bool(true),
  colors: strArray(60),
  tags: strArray(60),
  featured: bool(false),
  published: bool(true),
  order: int0(0),
  warranty: optText(120),
  dimensions: optText(160),
  material: optText(160),
  seoTitle: optText(200),
  seoDescription: optText(320),
  categoryId: optText(60),
  images: z
    .array(
      z.object({
        url: z.string().trim().min(3, "آدرس تصویر معتبر نیست").max(600),
        alt: optText(200),
        order: int0(0),
      })
    )
    .max(20)
    .default([]),
  specs: z
    .array(
      z.object({
        key: z.string().trim().min(1, "عنوان مشخصه را وارد کنید").max(120),
        value: z.string().trim().min(1, "مقدار مشخصه را وارد کنید").max(400),
        order: int0(0),
      })
    )
    .max(60)
    .default([]),
});

/** ---------- دسته‌بندی ---------- */
export const adminCategorySchema = z.object({
  name: title(160),
  slug: optText(160),
  description: optText(1200),
  image: optText(600),
  icon: optText(60),
  section: z.enum(["CATALOG", "SHOP", "BOTH"]).default("BOTH"),
  order: int0(0),
  published: bool(true),
  parentId: optText(60),
  seoTitle: optText(200),
  seoDescription: optText(320),
});

/** ---------- پروژه ---------- */
export const adminProjectSchema = z.object({
  title: title(220),
  slug: optText(220),
  excerpt: optText(500),
  content: optText(20000),
  cover: optText(600),
  gallery: strArray(600),
  client: optText(160),
  location: optText(160),
  area: optText(60),
  year: optText(20),
  services: strArray(120),
  featured: bool(false),
  published: bool(true),
  order: int0(0),
  seoTitle: optText(200),
  seoDescription: optText(320),
});

/** ---------- مقاله ---------- */
export const adminPostSchema = z.object({
  title: title(240),
  slug: optText(240),
  excerpt: optText(500),
  content: optText(60000),
  cover: optText(600),
  tags: strArray(80),
  category: optText(120),
  readTime: int0(5),
  featured: bool(false),
  published: bool(true),
  order: int0(0),
  publishedAt: optText(40),
  seoTitle: optText(200),
  seoDescription: optText(320),
});

/** ---------- کاتالوگ ---------- */
export const adminCatalogSchema = z.object({
  title: title(200),
  description: optText(800),
  cover: optText(600),
  fileUrl: z.string().trim().min(3, "فایل کاتالوگ را آپلود کنید").max(600),
  fileSize: optText(40),
  pages: optInt(5000),
  year: optText(20),
  published: bool(true),
  order: int0(0),
});

/** ---------- ویدیو ---------- */
export const adminVideoSchema = z.object({
  title: title(200),
  description: optText(800),
  url: z.string().trim().min(5, "لینک ویدیو را وارد کنید").max(600),
  thumbnail: optText(600),
  duration: optText(20),
  published: bool(true),
  featured: bool(false),
  order: int0(0),
});

/** ---------- خدمت ---------- */
export const adminServiceSchema = z.object({
  title: title(200),
  slug: optText(200),
  icon: z.string().trim().min(1).max(60).default("Wrench"),
  excerpt: optText(600),
  content: optText(20000),
  cover: optText(600),
  published: bool(true),
  order: int0(0),
});

/** ---------- بنر ---------- */
export const adminBannerSchema = z.object({
  title: title(200),
  subtitle: optText(300),
  text: optText(800),
  image: optText(600),
  link: optText(600),
  ctaLabel: optText(80),
  position: z.string().trim().min(2).max(60).default("home-hero"),
  active: bool(true),
  order: int0(0),
});

/** ---------- متن‌های سایت ---------- */
export const adminContentSchema = z.object({
  key: z.string().trim().min(2, "کلید را وارد کنید").max(120),
  value: z.string().max(20000).default(""),
  label: z.string().trim().min(2, "برچسب را وارد کنید").max(200),
  group: z.string().trim().min(1).max(60).default("general"),
  type: z.enum(["text", "textarea", "html", "image", "number", "link"]).default("text"),
  order: int0(0),
});

/** ---------- سفارش (فقط ویرایش وضعیت) ---------- */
export const adminOrderSchema = z.object({
  status: z
    .enum(["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELED", "REFUNDED"])
    .optional(),
  trackingCode: optText(80).optional(),
  adminNote: optText(1000).optional(),
  paid: z.boolean().optional(),
});

/** ---------- پیام تماس ---------- */
export const adminMessageSchema = z.object({
  read: z.boolean().optional(),
  archived: z.boolean().optional(),
});

/** ---------- کاربران و مدیران ---------- */
const userBase = {
  firstName: z.string().trim().min(2, "نام را وارد کنید").max(60),
  lastName: z.string().trim().min(2, "نام خانوادگی را وارد کنید").max(60),
  email: z.preprocess(
    (v) => (v === "" || v === undefined || v === null ? null : String(v).trim().toLowerCase()),
    z.string().email("ایمیل معتبر نیست").nullable()
  ),
  phone: z.preprocess(
    (v) => (v === "" || v === undefined || v === null ? null : normalizePhone(String(v))),
    z
      .string()
      .refine((v) => IR_MOBILE_REGEX.test(v), "شماره موبایل باید مانند 09120000000 باشد")
      .nullable()
  ),
  role: z.enum(["USER", "EDITOR", "ADMIN", "SUPER_ADMIN"]).default("USER"),
  blocked: bool(false),
};

const hasIdentity = (d: { email: string | null; phone: string | null }) =>
  Boolean(d.email || d.phone);

export const adminUserCreateSchema = z
  .object({
    ...userBase,
    password: z.string().min(6, "رمز عبور حداقل ۶ حرف باشد").max(72),
  })
  .refine(hasIdentity, { message: "ایمیل یا شماره موبایل الزامی است", path: ["email"] });

export const adminUserUpdateSchema = z
  .object({
    ...userBase,
    password: z.preprocess(
      (v) => (v === "" || v === undefined || v === null ? null : v),
      z.string().min(6, "رمز عبور حداقل ۶ حرف باشد").max(72).nullable()
    ),
  })
  .refine(hasIdentity, { message: "ایمیل یا شماره موبایل الزامی است", path: ["email"] });
