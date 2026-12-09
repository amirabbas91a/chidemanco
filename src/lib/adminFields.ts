/** توصیف فیلدهای فرم و ستون‌های جدول پنل مدیریت (بدون وابستگی سروری) */

export type FieldType =
  | "text"
  | "textarea"
  | "html"
  | "number"
  | "switch"
  | "select"
  | "image"
  | "file"
  | "tags"
  | "images"
  | "specs"
  | "date"
  | "password";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  hint?: string;
  placeholder?: string;
  required?: boolean;
  full?: boolean;
  ltr?: boolean;
  rows?: number;
  options?: { value: string; label: string }[];
  /** پر شدن گزینه‌ها از داده‌های سرور: دسته‌بندی‌ها */
  optionsFrom?: "categories" | "icons";
  /** نمایش شرطی — فقط وقتی فیلد دیگر مقدار مشخصی دارد */
  showIf?: { field: string; equals: string | boolean };
};

export type Column = {
  name: string;
  label: string;
  render?: "text" | "bool" | "price" | "date" | "badge" | "image" | "type" | "status" | "role";
  width?: string;
};

export type ResourceUI = {
  title: string;
  singular: string;
  description?: string;
  fields: Field[];
  columns: Column[];
  defaults: Record<string, unknown>;
  canCreate?: boolean;
  canDelete?: boolean;
  filters?: { name: string; label: string; options: { value: string; label: string }[] }[];
};

const SEO_FIELDS: Field[] = [
  { name: "seoTitle", label: "عنوان سئو", type: "text", hint: "خالی بماند = عنوان اصلی" },
  { name: "seoDescription", label: "توضیحات متا", type: "textarea", rows: 2, full: true },
];

const PUBLISH_FIELDS: Field[] = [
  { name: "published", label: "منتشر شود", type: "switch" },
  { name: "featured", label: "ویژه (نمایش در صفحه اصلی)", type: "switch" },
  { name: "order", label: "ترتیب نمایش", type: "number", hint: "کوچکتر = بالاتر" },
];

export const RESOURCE_UI: Record<string, ResourceUI> = {
  products: {
    title: "محصولات",
    singular: "محصول",
    description:
      "محصولات «کاتالوگ» بدون قیمت و با دکمه «تماس بگیرید» نمایش داده می‌شوند. قیمت فقط برای محصولات «فروشگاه آنلاین» و به صورت اختیاری قابل ثبت است.",
    fields: [
      { name: "name", label: "نام محصول", type: "text", required: true },
      { name: "slug", label: "نامک (URL)", type: "text", ltr: true, hint: "خالی بماند = خودکار" },
      {
        name: "type",
        label: "نوع نمایش",
        type: "select",
        options: [
          { value: "CATALOG", label: "کاتالوگ (بدون قیمت — تماس بگیرید)" },
          { value: "SHOP", label: "فروشگاه آنلاین (قابل خرید)" },
        ],
      },
      { name: "categoryId", label: "دسته‌بندی", type: "select", optionsFrom: "categories" },
      { name: "code", label: "کد محصول", type: "text", ltr: true },
      { name: "unit", label: "واحد شمارش", type: "text" },
      {
        name: "price",
        label: "قیمت (تومان)",
        type: "number",
        showIf: { field: "type", equals: "SHOP" },
        hint: "اختیاری — خالی بماند «تماس بگیرید» نمایش داده می‌شود",
      },
      {
        name: "oldPrice",
        label: "قیمت قبل از تخفیف",
        type: "number",
        showIf: { field: "type", equals: "SHOP" },
      },
      {
        name: "stock",
        label: "موجودی انبار",
        type: "number",
        showIf: { field: "type", equals: "SHOP" },
      },
      {
        name: "callForPrice",
        label: "نمایش «تماس بگیرید» به جای قیمت",
        type: "switch",
        showIf: { field: "type", equals: "SHOP" },
      },
      { name: "shortDesc", label: "توضیح کوتاه", type: "textarea", rows: 2, full: true },
      { name: "description", label: "توضیحات کامل", type: "html", full: true },
      { name: "images", label: "تصاویر محصول", type: "images", full: true },
      { name: "specs", label: "مشخصات فنی", type: "specs", full: true },
      { name: "material", label: "متریال", type: "text" },
      { name: "dimensions", label: "ابعاد", type: "text" },
      { name: "warranty", label: "گارانتی", type: "text" },
      { name: "colors", label: "رنگ‌بندی", type: "tags" },
      { name: "tags", label: "برچسب‌ها", type: "tags" },
      ...PUBLISH_FIELDS,
      ...SEO_FIELDS,
    ],
    columns: [
      { name: "images", label: "تصویر", render: "image", width: "4.5rem" },
      { name: "name", label: "نام محصول" },
      { name: "type", label: "نوع", render: "type" },
      { name: "price", label: "قیمت", render: "price" },
      { name: "stock", label: "موجودی" },
      { name: "published", label: "انتشار", render: "bool" },
    ],
    defaults: {
      name: "",
      slug: "",
      type: "CATALOG",
      categoryId: "",
      code: "",
      unit: "عدد",
      price: "",
      oldPrice: "",
      stock: 0,
      callForPrice: true,
      shortDesc: "",
      description: "",
      images: [],
      specs: [],
      material: "",
      dimensions: "",
      warranty: "",
      colors: [],
      tags: [],
      published: true,
      featured: false,
      order: 0,
      seoTitle: "",
      seoDescription: "",
    },
    filters: [
      {
        name: "type",
        label: "نوع",
        options: [
          { value: "", label: "همه" },
          { value: "CATALOG", label: "کاتالوگ" },
          { value: "SHOP", label: "فروشگاه" },
        ],
      },
      {
        name: "published",
        label: "وضعیت",
        options: [
          { value: "", label: "همه" },
          { value: "true", label: "منتشر شده" },
          { value: "false", label: "پیش‌نویس" },
        ],
      },
    ],
  },

  categories: {
    title: "دسته‌بندی‌ها",
    singular: "دسته‌بندی",
    description: "ساختار درختی دسته‌ها؛ دسته والد را خالی بگذارید تا دسته اصلی ساخته شود.",
    fields: [
      { name: "name", label: "نام دسته", type: "text", required: true },
      { name: "slug", label: "نامک (URL)", type: "text", ltr: true, hint: "خالی بماند = خودکار" },
      { name: "parentId", label: "دسته والد", type: "select", optionsFrom: "categories" },
      {
        name: "section",
        label: "نمایش در بخش",
        type: "select",
        options: [
          { value: "BOTH", label: "کاتالوگ و فروشگاه" },
          { value: "CATALOG", label: "فقط کاتالوگ" },
          { value: "SHOP", label: "فقط فروشگاه آنلاین" },
        ],
      },
      { name: "icon", label: "آیکون", type: "select", optionsFrom: "icons" },
      { name: "image", label: "تصویر دسته", type: "image", full: true },
      { name: "description", label: "توضیحات", type: "textarea", rows: 3, full: true },
      { name: "published", label: "منتشر شود", type: "switch" },
      { name: "order", label: "ترتیب نمایش", type: "number" },
      ...SEO_FIELDS,
    ],
    columns: [
      { name: "image", label: "تصویر", render: "image", width: "4.5rem" },
      { name: "name", label: "نام دسته" },
      { name: "parent", label: "والد", render: "badge" },
      { name: "section", label: "بخش", render: "badge" },
      { name: "published", label: "انتشار", render: "bool" },
    ],
    defaults: {
      name: "",
      slug: "",
      parentId: "",
      section: "BOTH",
      icon: "",
      image: "",
      description: "",
      published: true,
      order: 0,
      seoTitle: "",
      seoDescription: "",
    },
  },

  projects: {
    title: "پروژه‌ها",
    singular: "پروژه",
    fields: [
      { name: "title", label: "عنوان پروژه", type: "text", required: true },
      { name: "slug", label: "نامک (URL)", type: "text", ltr: true },
      { name: "client", label: "کارفرما", type: "text" },
      { name: "location", label: "موقعیت", type: "text" },
      { name: "area", label: "متراژ", type: "text", placeholder: "مثلاً ۴۵۰ متر مربع" },
      { name: "year", label: "سال اجرا", type: "text", placeholder: "۱۴۰۳" },
      { name: "cover", label: "تصویر شاخص", type: "image", full: true },
      { name: "excerpt", label: "خلاصه", type: "textarea", rows: 2, full: true },
      { name: "content", label: "شرح پروژه", type: "html", full: true },
      { name: "gallery", label: "گالری تصاویر", type: "tags", full: true, hint: "آدرس هر تصویر را وارد و Enter بزنید" },
      { name: "services", label: "خدمات اجرا شده", type: "tags", full: true },
      ...PUBLISH_FIELDS,
      ...SEO_FIELDS,
    ],
    columns: [
      { name: "cover", label: "تصویر", render: "image", width: "4.5rem" },
      { name: "title", label: "عنوان" },
      { name: "client", label: "کارفرما" },
      { name: "year", label: "سال" },
      { name: "published", label: "انتشار", render: "bool" },
    ],
    defaults: {
      title: "",
      slug: "",
      client: "",
      location: "",
      area: "",
      year: "",
      cover: "",
      excerpt: "",
      content: "",
      gallery: [],
      services: [],
      published: true,
      featured: false,
      order: 0,
      seoTitle: "",
      seoDescription: "",
    },
  },

  posts: {
    title: "مقالات وبلاگ",
    singular: "مقاله",
    fields: [
      { name: "title", label: "عنوان مقاله", type: "text", required: true },
      { name: "slug", label: "نامک (URL)", type: "text", ltr: true },
      { name: "category", label: "دسته مقاله", type: "text", placeholder: "دکوراسیون اداری" },
      { name: "readTime", label: "زمان مطالعه (دقیقه)", type: "number" },
      { name: "cover", label: "تصویر شاخص", type: "image", full: true },
      { name: "excerpt", label: "خلاصه", type: "textarea", rows: 2, full: true },
      { name: "content", label: "متن مقاله", type: "html", full: true },
      { name: "tags", label: "برچسب‌ها", type: "tags", full: true },
      { name: "publishedAt", label: "تاریخ انتشار", type: "date" },
      ...PUBLISH_FIELDS,
      ...SEO_FIELDS,
    ],
    columns: [
      { name: "cover", label: "تصویر", render: "image", width: "4.5rem" },
      { name: "title", label: "عنوان" },
      { name: "category", label: "دسته" },
      { name: "publishedAt", label: "انتشار", render: "date" },
      { name: "published", label: "وضعیت", render: "bool" },
    ],
    defaults: {
      title: "",
      slug: "",
      category: "",
      readTime: 5,
      cover: "",
      excerpt: "",
      content: "",
      tags: [],
      publishedAt: "",
      published: true,
      featured: false,
      order: 0,
      seoTitle: "",
      seoDescription: "",
    },
  },

  catalogs: {
    title: "کاتالوگ‌ها",
    singular: "کاتالوگ",
    description: "فایل PDF کاتالوگ را آپلود کنید تا در صفحه کاتالوگ قابل دانلود شود.",
    fields: [
      { name: "title", label: "عنوان کاتالوگ", type: "text", required: true },
      { name: "year", label: "سال", type: "text" },
      { name: "fileUrl", label: "فایل کاتالوگ (PDF)", type: "file", full: true, required: true },
      { name: "cover", label: "تصویر جلد", type: "image", full: true },
      { name: "description", label: "توضیحات", type: "textarea", rows: 3, full: true },
      { name: "pages", label: "تعداد صفحات", type: "number" },
      { name: "fileSize", label: "حجم فایل", type: "text", placeholder: "۱۲ مگابایت" },
      { name: "published", label: "منتشر شود", type: "switch" },
      { name: "order", label: "ترتیب نمایش", type: "number" },
    ],
    columns: [
      { name: "cover", label: "جلد", render: "image", width: "4.5rem" },
      { name: "title", label: "عنوان" },
      { name: "pages", label: "صفحات" },
      { name: "downloads", label: "دانلود" },
      { name: "published", label: "انتشار", render: "bool" },
    ],
    defaults: {
      title: "",
      year: "",
      fileUrl: "",
      cover: "",
      description: "",
      pages: "",
      fileSize: "",
      published: true,
      order: 0,
    },
  },

  videos: {
    title: "ویدیوها",
    singular: "ویدیو",
    description: "لینک آپارات، یوتیوب یا فایل mp4 پشتیبانی می‌شود.",
    fields: [
      { name: "title", label: "عنوان ویدیو", type: "text", required: true },
      { name: "url", label: "لینک ویدیو", type: "text", ltr: true, required: true, full: true },
      { name: "thumbnail", label: "تصویر پیش‌نمایش", type: "image", full: true },
      { name: "description", label: "توضیحات", type: "textarea", rows: 3, full: true },
      { name: "duration", label: "مدت زمان", type: "text", placeholder: "۰۳:۲۵" },
      { name: "published", label: "منتشر شود", type: "switch" },
      { name: "featured", label: "ویژه", type: "switch" },
      { name: "order", label: "ترتیب نمایش", type: "number" },
    ],
    columns: [
      { name: "thumbnail", label: "پیش‌نمایش", render: "image", width: "4.5rem" },
      { name: "title", label: "عنوان" },
      { name: "duration", label: "مدت" },
      { name: "published", label: "انتشار", render: "bool" },
    ],
    defaults: {
      title: "",
      url: "",
      thumbnail: "",
      description: "",
      duration: "",
      published: true,
      featured: false,
      order: 0,
    },
  },

  services: {
    title: "خدمات",
    singular: "خدمت",
    fields: [
      { name: "title", label: "عنوان خدمت", type: "text", required: true },
      { name: "slug", label: "نامک (URL)", type: "text", ltr: true },
      { name: "icon", label: "آیکون", type: "select", optionsFrom: "icons" },
      { name: "cover", label: "تصویر", type: "image", full: true },
      { name: "excerpt", label: "توضیح کوتاه", type: "textarea", rows: 2, full: true },
      { name: "content", label: "شرح کامل", type: "html", full: true },
      { name: "published", label: "منتشر شود", type: "switch" },
      { name: "order", label: "ترتیب نمایش", type: "number" },
    ],
    columns: [
      { name: "title", label: "عنوان" },
      { name: "icon", label: "آیکون", render: "badge" },
      { name: "published", label: "انتشار", render: "bool" },
    ],
    defaults: {
      title: "",
      slug: "",
      icon: "Wrench",
      cover: "",
      excerpt: "",
      content: "",
      published: true,
      order: 0,
    },
  },

  banners: {
    title: "بنرها",
    singular: "بنر",
    description: "بنرهای اسلایدر صفحه اصلی و بخش‌های تبلیغاتی سایت.",
    fields: [
      { name: "title", label: "عنوان", type: "text", required: true },
      { name: "subtitle", label: "زیرعنوان", type: "text" },
      { name: "position", label: "موقعیت نمایش", type: "text", ltr: true, hint: "home-hero, home-mid, shop-top" },
      { name: "image", label: "تصویر بنر", type: "image", full: true },
      { name: "text", label: "متن", type: "textarea", rows: 2, full: true },
      { name: "link", label: "لینک مقصد", type: "text", ltr: true },
      { name: "ctaLabel", label: "متن دکمه", type: "text" },
      { name: "active", label: "فعال", type: "switch" },
      { name: "order", label: "ترتیب نمایش", type: "number" },
    ],
    columns: [
      { name: "image", label: "تصویر", render: "image", width: "4.5rem" },
      { name: "title", label: "عنوان" },
      { name: "position", label: "موقعیت", render: "badge" },
      { name: "active", label: "فعال", render: "bool" },
    ],
    defaults: {
      title: "",
      subtitle: "",
      position: "home-hero",
      image: "",
      text: "",
      link: "",
      ctaLabel: "",
      active: true,
      order: 0,
    },
  },

  contents: {
    title: "متن‌های سایت",
    singular: "متن",
    description:
      "تمام متن‌های پویا با کلید یکتا ذخیره می‌شوند؛ با ویرایش مقدار، متن در سایت تغییر می‌کند.",
    fields: [
      { name: "key", label: "کلید", type: "text", ltr: true, required: true, hint: "مثلاً home.hero.title" },
      { name: "label", label: "برچسب فارسی", type: "text", required: true },
      { name: "group", label: "گروه", type: "text", ltr: true, hint: "home, footer, about" },
      {
        name: "type",
        label: "نوع مقدار",
        type: "select",
        options: [
          { value: "text", label: "متن کوتاه" },
          { value: "textarea", label: "متن بلند" },
          { value: "html", label: "HTML" },
          { value: "image", label: "تصویر" },
          { value: "number", label: "عدد" },
          { value: "link", label: "لینک" },
        ],
      },
      { name: "value", label: "مقدار", type: "textarea", rows: 4, full: true },
      { name: "order", label: "ترتیب", type: "number" },
    ],
    columns: [
      { name: "label", label: "برچسب" },
      { name: "key", label: "کلید", render: "badge" },
      { name: "group", label: "گروه", render: "badge" },
      { name: "value", label: "مقدار" },
    ],
    defaults: { key: "", label: "", group: "general", type: "text", value: "", order: 0 },
  },

  orders: {
    title: "سفارش‌ها",
    singular: "سفارش",
    description: "سفارش‌های فروشگاه آنلاین؛ وضعیت و کد رهگیری را از اینجا به‌روزرسانی کنید.",
    canCreate: false,
    fields: [
      {
        name: "status",
        label: "وضعیت سفارش",
        type: "select",
        options: [
          { value: "PENDING", label: "در انتظار بررسی" },
          { value: "CONFIRMED", label: "تایید شده" },
          { value: "PROCESSING", label: "در حال آماده‌سازی" },
          { value: "SHIPPED", label: "ارسال شده" },
          { value: "DELIVERED", label: "تحویل داده شده" },
          { value: "CANCELED", label: "لغو شده" },
          { value: "REFUNDED", label: "مرجوع شده" },
        ],
      },
      { name: "trackingCode", label: "کد رهگیری مرسوله", type: "text", ltr: true },
      { name: "paid", label: "پرداخت شده", type: "switch" },
      { name: "adminNote", label: "یادداشت مدیر", type: "textarea", rows: 3, full: true },
    ],
    columns: [
      { name: "number", label: "شماره سفارش", render: "badge" },
      { name: "fullName", label: "خریدار" },
      { name: "phone", label: "تلفن" },
      { name: "total", label: "مبلغ", render: "price" },
      { name: "status", label: "وضعیت", render: "status" },
      { name: "createdAt", label: "تاریخ", render: "date" },
    ],
    defaults: { status: "PENDING", trackingCode: "", paid: false, adminNote: "" },
    filters: [
      {
        name: "status",
        label: "وضعیت",
        options: [
          { value: "", label: "همه" },
          { value: "PENDING", label: "در انتظار بررسی" },
          { value: "CONFIRMED", label: "تایید شده" },
          { value: "PROCESSING", label: "در حال آماده‌سازی" },
          { value: "SHIPPED", label: "ارسال شده" },
          { value: "DELIVERED", label: "تحویل داده شده" },
          { value: "CANCELED", label: "لغو شده" },
        ],
      },
    ],
  },

  messages: {
    title: "پیام‌های تماس",
    singular: "پیام",
    canCreate: false,
    fields: [
      { name: "read", label: "خوانده شده", type: "switch" },
      { name: "archived", label: "بایگانی شود", type: "switch" },
    ],
    columns: [
      { name: "name", label: "نام" },
      { name: "phone", label: "تلفن" },
      { name: "subject", label: "موضوع" },
      { name: "message", label: "پیام" },
      { name: "read", label: "خوانده", render: "bool" },
      { name: "createdAt", label: "تاریخ", render: "date" },
    ],
    defaults: { read: true, archived: false },
    filters: [
      {
        name: "archived",
        label: "بایگانی",
        options: [
          { value: "false", label: "پیام‌های جاری" },
          { value: "true", label: "بایگانی شده" },
        ],
      },
    ],
  },

  users: {
    title: "کاربران و مدیران",
    singular: "کاربر",
    description: "افزودن، ویرایش، تغییر نقش و مسدودسازی کاربران. نقش مدیر ارشد فقط توسط مدیر ارشد قابل تعیین است.",
    fields: [
      { name: "firstName", label: "نام", type: "text", required: true },
      { name: "lastName", label: "نام خانوادگی", type: "text", required: true },
      { name: "email", label: "ایمیل", type: "text", ltr: true },
      { name: "phone", label: "موبایل", type: "text", ltr: true, placeholder: "09120000000" },
      {
        name: "role",
        label: "نقش",
        type: "select",
        options: [
          { value: "USER", label: "کاربر" },
          { value: "EDITOR", label: "نویسنده" },
          { value: "ADMIN", label: "مدیر" },
          { value: "SUPER_ADMIN", label: "مدیر ارشد" },
        ],
      },
      { name: "password", label: "رمز عبور", type: "password", hint: "در ویرایش، خالی بماند = بدون تغییر" },
      { name: "blocked", label: "مسدود شده", type: "switch" },
    ],
    columns: [
      { name: "firstName", label: "نام" },
      { name: "email", label: "ایمیل" },
      { name: "phone", label: "موبایل" },
      { name: "role", label: "نقش", render: "role" },
      { name: "blocked", label: "مسدود", render: "bool" },
      { name: "createdAt", label: "عضویت", render: "date" },
    ],
    defaults: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "USER",
      password: "",
      blocked: false,
    },
    filters: [
      {
        name: "role",
        label: "نقش",
        options: [
          { value: "", label: "همه" },
          { value: "USER", label: "کاربر" },
          { value: "EDITOR", label: "نویسنده" },
          { value: "ADMIN", label: "مدیر" },
          { value: "SUPER_ADMIN", label: "مدیر ارشد" },
        ],
      },
    ],
  },
};
