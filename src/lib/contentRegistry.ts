/**
 * ---------------------------------------------------------------------------
 * فهرست کامل متن‌های سایت (CMS داخلی)
 * ---------------------------------------------------------------------------
 * هر متنی که در سایت دیده می‌شود یک کلید در این فایل دارد و از مسیر
 * «پنل مدیریت › متن‌های سایت» قابل ویرایش است.
 *
 * قواعد:
 *  • اگر برای یک کلید ردیفی در پایگاه داده باشد، همان مقدار (حتی خالی) نمایش
 *    داده می‌شود؛ پس با «خالی کردن همه متن‌ها» سایت کاملاً فلت می‌شود.
 *  • اگر ردیفی وجود نداشته باشد، مقدار پیش‌فرض همین فایل استفاده می‌شود.
 */
export type ContentType = "text" | "textarea" | "html" | "image" | "link" | "number";
export type ContentEntry = {
  key: string;
  label: string;
  type?: ContentType;
  default: string;
  hint?: string;
};
export type ContentGroup = {
  id: string;
  title: string;
  description?: string;
  items: ContentEntry[];
};
/* ========================================================================= */
/* ۱) هویت برند و اطلاعات تماس                                               */
/* ========================================================================= */
const BRAND: ContentGroup = {
  id: "brand",
  title: "هویت برند",
  description: "نام، شعار و متن‌های پایه که در همه صفحات تکرار می‌شوند.",
  items: [
    { key: "brand.name", label: "نام کامل برند", default: "مبلمان اداری چیدمان" },
    { key: "brand.short", label: "نام کوتاه برند", default: "چیدمان" },
    { key: "brand.logoLine1", label: "لوگو — خط اول", default: "مبلمان اداری" },
    { key: "brand.logoLine2", label: "لوگو — واژه طلایی", default: "چیدمان" },
    { key: "brand.logoLatin", label: "لوگو — نوشته لاتین", default: "CHIDEMAN OFFICE" },
    {
      key: "seo.title",
      label: "عنوان سایت (تب مرورگر و گوگل)",
      default: "مبلمان اداری چیدمان | شماره تلفن: ۰۲۱۸۸۲۱۲۳۰۳",
    },
    {
      key: "seo.description",
      label: "توضیح سایت برای گوگل",
      type: "textarea",
      default:
        "طراحی، تولید و اجرای مبلمان اداری لوکس؛ پارتیشن اداری، میز اداری، کمد و فایلینگ، صندلی و مبل اداری. مشاوره و بازدید رایگان — ۰۲۱۸۸۲۱۲۳۰۳",
    },
    {
      key: "seo.keywords",
      label: "کلیدواژه‌ها (با کاما جدا کنید)",
      type: "textarea",
      default:
        "مبلمان اداری, مبلمان اداری چیدمان, پارتیشن اداری, میز اداری, میز مدیریت, میز کنفرانس, صندلی اداری, کمد و فایلینگ, دکوراسیون اداری, مبلمان اداری تهران, chidemanco",
    },
  ],
};
const CONTACT: ContentGroup = {
  id: "contact",
  title: "اطلاعات تماس و نشانی",
  description: "تلفن، ایمیل، آدرس و ساعات کاری — در هدر، فوتر، منو و صفحه تماس استفاده می‌شود.",
  items: [
    { key: "contact.phone", label: "تلفن ثابت (لاتین، برای لینک تماس)", default: "02188212303" },
    { key: "contact.phoneFa", label: "تلفن ثابت (نمایشی/فارسی)", default: "۰۲۱۸۸۲۱۲۳۰۳" },
    { key: "contact.mobile", label: "موبایل (لاتین)", default: "09121234567" },
    { key: "contact.mobileFa", label: "موبایل (نمایشی/فارسی)", default: "۰۹۱۲۱۲۳۴۵۶۷" },
    { key: "contact.email", label: "ایمیل", default: "info@chidemanco.com" },
    {
      key: "contact.address",
      label: "نشانی",
      type: "textarea",
      default: "تهران، خیابان ولیعصر، بالاتر از میدان ونک، برج تجاری چیدمان، طبقه ۵",
    },
    {
      key: "contact.workHours",
      label: "ساعات کاری",
      default: "شنبه تا چهارشنبه ۹ الی ۱۸ — پنجشنبه ۹ الی ۱۴",
    },
    {
      key: "contact.mapEmbed",
      label: "کد نقشه (آدرس iframe گوگل مپ)",
      type: "link",
      default: "https://maps.google.com/maps?q=tehran%20vanak&t=&z=14&ie=UTF8&iwloc=&output=embed",
    },
  ],
};
const SOCIAL: ContentGroup = {
  id: "social",
  title: "شبکه‌های اجتماعی",
  description: "نشانی صفحه‌ها؛ هر کدام را خالی بگذارید، آیکون آن در سایت نمایش داده نمی‌شود.",
  items: [
    { key: "social.instagram.label", label: "برچسب اینستاگرام", default: "اینستاگرام" },
    { key: "social.instagram", label: "نشانی اینستاگرام", type: "link", default: "https://instagram.com/chidemanco" },
    { key: "social.telegram.label", label: "برچسب تلگرام", default: "تلگرام" },
    { key: "social.telegram", label: "نشانی تلگرام", type: "link", default: "https://t.me/chidemanco" },
    { key: "social.whatsapp.label", label: "برچسب واتساپ", default: "واتساپ" },
    { key: "social.whatsapp", label: "نشانی واتساپ", type: "link", default: "https://wa.me/989121234567" },
    { key: "social.linkedin.label", label: "برچسب لینکدین", default: "لینکدین" },
    { key: "social.linkedin", label: "نشانی لینکدین", type: "link", default: "https://linkedin.com/company/chidemanco" },
    { key: "social.aparat.label", label: "برچسب آپارات", default: "آپارات" },
    { key: "social.aparat", label: "نشانی آپارات", type: "link", default: "https://aparat.com/chidemanco" },
  ],
};
/* ========================================================================= */
/* ۲) هدر، منو و ابزارها                                                     */
/* ========================================================================= */
const HEADER: ContentGroup = {
  id: "header",
  title: "هدر سایت",
  description: "برچسب دکمه‌ها و نوشته‌های نوار بالای سایت.",
  items: [
    { key: "header.products", label: "دکمه محصولات", default: "محصولات" },
    { key: "header.shop", label: "دکمه فروشگاه آنلاین", default: "فروشگاه آنلاین" },
    { key: "header.menu", label: "دکمه منو", default: "منو" },
    { key: "header.callLabel", label: "عنوان کوچک بالای شماره تلفن", default: "تماس مستقیم" },
    { key: "header.searchAria", label: "توضیح دکمه جستجو", default: "جستجو" },
    { key: "header.cartAria", label: "توضیح دکمه سبد خرید", default: "سبد خرید" },
    { key: "header.accountAria", label: "توضیح دکمه حساب کاربری", default: "حساب کاربری" },
    { key: "header.loginAria", label: "توضیح دکمه ورود", default: "ورود" },
    { key: "header.skipToContent", label: "لینک پرش به محتوا", default: "رفتن به محتوای اصلی" },
    { key: "header.home", label: "عنوان خانه در مسیر راهنما", default: "خانه" },
    { key: "header.breadcrumbAria", label: "توضیح مسیر راهنما", default: "مسیر صفحه" },
  ],
};
const MEGAMENU: ContentGroup = {
  id: "megamenu",
  title: "منوی کشویی دسته‌بندی‌ها",
  items: [
    { key: "megamenu.title", label: "عنوان منو", default: "دسته‌بندی محصولات" },
    { key: "megamenu.groupsSuffix", label: "متن بعد از تعداد گروه‌ها", default: "گروه اصلی" },
    { key: "megamenu.viewAll", label: "لینک مشاهده همه", default: "مشاهده همه محصولات" },
    { key: "megamenu.subSuffix", label: "متن بعد از تعداد زیرمجموعه", default: "زیرمجموعه" },
    { key: "megamenu.soon", label: "متن دسته بدون زیرمجموعه", default: "به‌زودی…" },
    {
      key: "megamenu.cta",
      label: "متن تشویقی پایین منو",
      type: "textarea",
      default: "مشاوره تخصصی و بازدید رایگان از محل پروژه شما",
    },
  ],
};
const DRAWER: ContentGroup = {
  id: "drawer",
  title: "منوی کشویی (دکمه منو)",
  description: "عنوان‌ها و برچسب‌های کشوی سمت راست.",
  items: [
    { key: "drawer.products", label: "دکمه محصولات", default: "محصولات" },
    { key: "drawer.shop", label: "دکمه فروشگاه", default: "فروشگاه" },
    { key: "drawer.sectionsTitle", label: "عنوان فهرست بخش‌ها", default: "بخش‌های سایت" },
    { key: "drawer.account", label: "دکمه حساب کاربری (کاربر وارد شده)", default: "حساب کاربری من" },
    { key: "drawer.login", label: "دکمه ورود (کاربر مهمان)", default: "ورود / ثبت نام" },
    { key: "drawer.close", label: "توضیح دکمه بستن", default: "بستن منو" },
  ],
};
const MENU_ITEMS: ContentGroup = {
  id: "menu",
  title: "آیتم‌های منوی سایت",
  description:
    "عنوان و توضیح هر بخش منو. برای پنهان کردن یک آیتم، عنوان آن را خالی بگذارید.",
  items: [
    { key: "menu.projects.title", label: "۱ — عنوان", default: "پروژه ها" },
    { key: "menu.projects.desc", label: "۱ — توضیح", default: "نمونه‌کارهای اجرا شده" },
    { key: "menu.catalog.title", label: "۲ — عنوان", default: "کاتالوگ" },
    { key: "menu.catalog.desc", label: "۲ — توضیح", default: "دانلود کاتالوگ محصولات" },
    { key: "menu.blog.title", label: "۳ — عنوان", default: "وبلاگ" },
    { key: "menu.blog.desc", label: "۳ — توضیح", default: "مقالات تخصصی دکوراسیون" },
    { key: "menu.videos.title", label: "۴ — عنوان", default: "ویدیو" },
    { key: "menu.videos.desc", label: "۴ — توضیح", default: "ویدیوهای معرفی و اجرا" },
    { key: "menu.services.title", label: "۵ — عنوان", default: "خدمات" },
    { key: "menu.services.desc", label: "۵ — توضیح", default: "طراحی، تولید و نصب" },
    { key: "menu.contact.title", label: "۶ — عنوان", default: "تماس با ما" },
    { key: "menu.contact.desc", label: "۶ — توضیح", default: "راه‌های ارتباطی" },
    { key: "menu.track.title", label: "۷ — پیگیری سفارش", default: "پیگیری سفارش" },
  ],
};
const SEARCH: ContentGroup = {
  id: "search",
  title: "پنجره جستجو",
  items: [
    {
      key: "search.placeholder",
      label: "متن راهنمای کادر جستجو",
      default: "نام محصول را جستجو کنید… مثلاً میز مدیریت",
    },
    { key: "search.hint", label: "راهنمای حداقل کاراکتر", default: "برای جستجو حداقل ۲ حرف وارد کنید" },
    { key: "search.empty", label: "پیام نتیجه‌ای یافت نشد", default: "محصولی یافت نشد. برای مشاوره تماس بگیرید." },
    { key: "search.close", label: "توضیح دکمه بستن", default: "بستن جستجو" },
  ],
};
const FLOATING: ContentGroup = {
  id: "floating",
  title: "دکمه‌های شناور",
  items: [
    { key: "floating.top", label: "دکمه بازگشت به بالا", default: "بازگشت به بالا" },
    { key: "floating.open", label: "توضیح باز کردن راه‌های تماس", default: "راه‌های تماس" },
    { key: "floating.close", label: "توضیح بستن راه‌های تماس", default: "بستن راه‌های تماس" },
  ],
};
/* ========================================================================= */
/* ۳) صفحه اصلی                                                              */
/* ========================================================================= */
const HOME_HERO: ContentGroup = {
  id: "home.hero",
  title: "صفحه اصلی — بخش نخست (Hero)",
  items: [
    { key: "home.hero.badge", label: "برچسب بالای عنوان", default: "طراحی، تولید و اجرای مبلمان اداری لوکس" },
    { key: "home.hero.title", label: "عنوان اصلی", default: "مبلمان اداری چیدمان" },
    { key: "home.hero.subtitle", label: "عنوان طلایی (خط دوم)", default: "معماری فضای کار حرفه‌ای" },
    {
      key: "home.hero.description",
      label: "متن توضیح",
      type: "textarea",
      default:
        "بیش از یک دهه تجربه در طراحی، تولید و اجرای پارتیشن اداری، میز مدیریت، سیستم‌های بایگانی و صندلی‌های ارگونومیک برای سازمان‌های پیشرو ایران. طراحی سه‌بعدی و بازدید از محل، کاملاً رایگان.",
    },
    {
      key: "home.hero.image",
      label: "تصویر بخش نخست (اسلاید اول گالری)",
      type: "image",
      default: "",
    },
    { key: "home.hero.imageAlt", label: "توضیح تصویر (alt)", default: "نمونه اجرای مبلمان اداری چیدمان" },
    { key: "home.hero.galleryPrev", label: "گالری — دکمه تصویر قبلی", default: "تصویر قبلی" },
    { key: "home.hero.galleryNext", label: "گالری — دکمه تصویر بعدی", default: "تصویر بعدی" },
    { key: "home.hero.cta1", label: "دکمه اول", default: "مشاهده محصولات" },
    { key: "home.hero.cta2", label: "لینک ویدیو معرفی", default: "تماشای ویدیو معرفی" },
    { key: "home.hero.stat1Value", label: "آمار ۱ — عدد", default: "۱۲+" },
    { key: "home.hero.stat1Label", label: "آمار ۱ — برچسب", default: "سال تجربه" },
    { key: "home.hero.stat2Value", label: "آمار ۲ — عدد", default: "۸۵۰+" },
    { key: "home.hero.stat2Label", label: "آمار ۲ — برچسب", default: "پروژه اجرا شده" },
    { key: "home.hero.stat3Value", label: "آمار ۳ — عدد", default: "۹۸٪" },
    { key: "home.hero.stat3Label", label: "آمار ۳ — برچسب", default: "رضایت کارفرما" },
    { key: "home.hero.warranty", label: "نشان گارانتی", default: "ضمانت کیفیت" },
    { key: "home.hero.cardEyebrow", label: "کارت شیشه‌ای — عنوان کوچک", default: "پروژه‌های سازمانی" },
    { key: "home.hero.cardTitle", label: "کارت شیشه‌ای — عنوان", default: "طراحی سه‌بعدی رایگان پیش از تولید" },
    { key: "home.hero.cardNote", label: "کارت شیشه‌ای — یادداشت", default: "میانگین زمان تحویل: ۲۱ روز کاری" },
  ],
};
const HOME_CATEGORIES: ContentGroup = {
  id: "home.categories",
  title: "صفحه اصلی — دسته‌بندی محصولات",
  items: [
    { key: "home.categories.eyebrow", label: "برچسب", default: "دسته‌بندی محصولات" },
    { key: "home.categories.title", label: "عنوان", default: "هر آنچه یک فضای اداری" },
    { key: "home.categories.highlight", label: "عنوان طلایی", default: "حرفه‌ای نیاز دارد" },
    {
      key: "home.categories.description",
      label: "توضیح",
      type: "textarea",
      default:
        "از پارتیشن و میز مدیریت تا سیستم‌های بایگانی و صندلی‌های ارگونومیک؛ همه در یک مجموعه با کیفیت یکپارچه.",
    },
    { key: "home.categories.subSuffix", label: "متن بعد از تعداد زیرمجموعه", default: "زیرمجموعه" },
    { key: "home.categories.moreSuffix", label: "متن بعد از تعداد بیشتر", default: "مورد" },
  ],
};
const HOME_CATALOG: ContentGroup = {
  id: "home.catalog",
  title: "صفحه اصلی — محصولات نمایشگاهی",
  items: [
    { key: "home.catalog.eyebrow", label: "برچسب", default: "محصولات نمایشگاهی" },
    { key: "home.catalog.title", label: "عنوان", default: "گزیده‌ای از" },
    { key: "home.catalog.highlight", label: "عنوان طلایی", default: "کالکشن چیدمان" },
    {
      key: "home.catalog.description",
      label: "توضیح",
      type: "textarea",
      default:
        "قیمت محصولات نمایشگاهی بر اساس متریال، ابعاد و تیراژ سفارش تعیین می‌شود؛ برای استعلام قیمت با کارشناسان ما تماس بگیرید.",
    },
    { key: "home.catalog.allLink", label: "دکمه همه محصولات", default: "همه محصولات" },
    { key: "home.catalog.boxTitle", label: "کارت پایانی — عنوان", default: "به دنبال خرید فوری اقلام آماده هستید؟" },
    {
      key: "home.catalog.boxDesc",
      label: "کارت پایانی — توضیح",
      type: "textarea",
      default: "در فروشگاه آنلاین چیدمان، محصولات قیمت‌گذاری‌شده را مستقیم و آنلاین خریداری کنید.",
    },
    { key: "home.catalog.boxCta1", label: "کارت پایانی — دکمه فروشگاه", default: "فروشگاه آنلاین" },
    { key: "home.catalog.boxCta2", label: "کارت پایانی — دکمه تماس", default: "مشاوره تلفنی" },
  ],
};
const HOME_PROCESS: ContentGroup = {
  id: "home.process",
  title: "صفحه اصلی — فرآیند همکاری",
  description: "عنوان بخش و پنج مرحله. برای حذف یک مرحله، عنوان آن را خالی بگذارید.",
  items: [
    { key: "home.process.eyebrow", label: "برچسب", default: "فرآیند همکاری" },
    { key: "home.process.title", label: "عنوان", default: "از ایده تا" },
    { key: "home.process.highlight", label: "عنوان طلایی", default: "تحویل کلید در دست" },
    {
      key: "home.process.description",
      label: "توضیح",
      type: "textarea",
      default:
        "مسیر شفاف و مرحله‌بندی‌شده‌ای که تجربه خرید مبلمان اداری را به یک پروژه مهندسی‌شده تبدیل می‌کند.",
    },
    { key: "home.process.step1.icon", label: "مرحله ۱ — آیکون", default: "Compass" },
    { key: "home.process.step1.title", label: "مرحله ۱ — عنوان", default: "مشاوره و بازدید" },
    {
      key: "home.process.step1.desc",
      label: "مرحله ۱ — توضیح",
      type: "textarea",
      default: "کارشناس ما در محل پروژه، نیازها و ابعاد فضا را برداشت می‌کند.",
    },
    { key: "home.process.step2.icon", label: "مرحله ۲ — آیکون", default: "DraftingCompass" },
    { key: "home.process.step2.title", label: "مرحله ۲ — عنوان", default: "طراحی سه‌بعدی" },
    {
      key: "home.process.step2.desc",
      label: "مرحله ۲ — توضیح",
      type: "textarea",
      default: "پلان چیدمان و رندر سه‌بعدی پیش از تولید، به‌صورت رایگان ارائه می‌شود.",
    },
    { key: "home.process.step3.icon", label: "مرحله ۳ — آیکون", default: "Factory" },
    { key: "home.process.step3.title", label: "مرحله ۳ — عنوان", default: "تولید تخصصی" },
    {
      key: "home.process.step3.desc",
      label: "مرحله ۳ — توضیح",
      type: "textarea",
      default: "ساخت در کارخانه با متریال درجه یک و کنترل کیفیت مرحله‌به‌مرحله.",
    },
    { key: "home.process.step4.icon", label: "مرحله ۴ — آیکون", default: "Truck" },
    { key: "home.process.step4.title", label: "مرحله ۴ — عنوان", default: "حمل و نصب" },
    {
      key: "home.process.step4.desc",
      label: "مرحله ۴ — توضیح",
      type: "textarea",
      default: "ارسال ایمن و نصب توسط تیم فنی در سراسر کشور.",
    },
    { key: "home.process.step5.icon", label: "مرحله ۵ — آیکون", default: "Wrench" },
    { key: "home.process.step5.title", label: "مرحله ۵ — عنوان", default: "خدمات پس از فروش" },
    {
      key: "home.process.step5.desc",
      label: "مرحله ۵ — توضیح",
      type: "textarea",
      default: "پشتیبانی و ضمانت همراه با سرویس دوره‌ای.",
    },
    { key: "home.process.cta", label: "دکمه پایانی", default: "جزئیات خدمات چیدمان" },
  ],
};
const HOME_SHOP: ContentGroup = {
  id: "home.shop",
  title: "صفحه اصلی — فروشگاه آنلاین",
  items: [
    { key: "home.shop.eyebrow", label: "برچسب", default: "فروشگاه آنلاین" },
    { key: "home.shop.title", label: "عنوان", default: "خرید آنلاین" },
    { key: "home.shop.highlight", label: "عنوان طلایی", default: "اقلام آماده ارسال" },
    {
      key: "home.shop.description",
      label: "توضیح",
      type: "textarea",
      default:
        "محصولاتی که در فروشگاه آنلاین قیمت‌گذاری شده‌اند را می‌توانید مستقیماً به سبد خرید اضافه کرده و سفارش خود را نهایی کنید.",
    },
    { key: "home.shop.cta", label: "دکمه ورود به فروشگاه", default: "ورود به فروشگاه" },
    { key: "home.shop.perk1.icon", label: "مزیت ۱ — آیکون", default: "Truck" },
    { key: "home.shop.perk1.title", label: "مزیت ۱ — عنوان", default: "ارسال سریع" },
    { key: "home.shop.perk1.desc", label: "مزیت ۱ — توضیح", default: "تهران ۴۸ ساعته" },
    { key: "home.shop.perk2.icon", label: "مزیت ۲ — آیکون", default: "Wallet" },
    { key: "home.shop.perk2.title", label: "مزیت ۲ — عنوان", default: "پرداخت امن" },
    { key: "home.shop.perk2.desc", label: "مزیت ۲ — توضیح", default: "درگاه معتبر بانکی" },
    { key: "home.shop.perk3.icon", label: "مزیت ۳ — آیکون", default: "BadgePercent" },
    { key: "home.shop.perk3.title", label: "مزیت ۳ — عنوان", default: "قیمت مستقیم" },
    { key: "home.shop.perk3.desc", label: "مزیت ۳ — توضیح", default: "بدون واسطه از کارخانه" },
    {
      key: "home.shop.emptyTitle",
      label: "پیام خالی — عنوان",
      default: "هنوز محصولی برای فروش آنلاین ثبت نشده است",
    },
    {
      key: "home.shop.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default: "مدیر سایت می‌تواند از پنل مدیریت، محصولات فروشگاهی را همراه با قیمت اضافه کند.",
    },
  ],
};
const HOME_PROJECTS: ContentGroup = {
  id: "home.projects",
  title: "صفحه اصلی — پروژه‌ها",
  items: [
    { key: "home.projects.eyebrow", label: "برچسب", default: "پروژه های اجرا شده" },
    { key: "home.projects.title", label: "عنوان", default: "نمونه‌کارهایی که" },
    { key: "home.projects.highlight", label: "عنوان طلایی", default: "روایت کیفیت‌اند" },
    {
      key: "home.projects.description",
      label: "توضیح",
      type: "textarea",
      default: "بخشی از پروژه‌های سازمانی، اداری و شرکتی که توسط تیم چیدمان طراحی و اجرا شده‌اند.",
    },
    { key: "home.projects.cta", label: "دکمه همه پروژه‌ها", default: "همه پروژه ها" },
    { key: "home.projects.areaUnit", label: "واحد متراژ", default: "متر" },
  ],
};
const HOME_TESTIMONIALS: ContentGroup = {
  id: "home.testimonials",
  title: "صفحه اصلی — نظر مشتریان",
  description: "برای حذف یک نظر، نام آن را خالی بگذارید.",
  items: [
    { key: "home.testimonials.eyebrow", label: "برچسب", default: "نظر کارفرمایان" },
    { key: "home.testimonials.title", label: "عنوان", default: "اعتماد" },
    { key: "home.testimonials.highlight", label: "عنوان طلایی", default: "۸۵۰ سازمان" },
    {
      key: "home.testimonials.description",
      label: "توضیح",
      type: "textarea",
      default: "رضایت مشتریان، معیار اصلی ما در طراحی و تولید مبلمان اداری است.",
    },
    { key: "home.testimonials.item1.name", label: "نظر ۱ — نام", default: "مهندس رضایی" },
    { key: "home.testimonials.item1.role", label: "نظر ۱ — سمت", default: "مدیر اداری، هلدینگ ساختمانی آرین" },
    {
      key: "home.testimonials.item1.text",
      label: "نظر ۱ — متن",
      type: "textarea",
      default:
        "پارتیشن‌های دوجداره شیشه‌ای فضای اداری ما را کاملاً متحول کرد. نظم اجرا و رعایت زمان‌بندی فوق‌العاده بود.",
    },
    { key: "home.testimonials.item2.name", label: "نظر ۲ — نام", default: "خانم موسوی" },
    { key: "home.testimonials.item2.role", label: "نظر ۲ — سمت", default: "مدیر منابع انسانی، شرکت داده‌پردازی نوین" },
    {
      key: "home.testimonials.item2.text",
      label: "نظر ۲ — متن",
      type: "textarea",
      default:
        "صندلی‌های ارگونومیک و میزهای کارگروهی باعث کاهش خستگی تیم شد. مشاوره پیش از خرید بسیار دقیق بود.",
    },
    { key: "home.testimonials.item3.name", label: "نظر ۳ — نام", default: "دکتر کریمی" },
    { key: "home.testimonials.item3.role", label: "نظر ۳ — سمت", default: "مؤسس کلینیک تخصصی مهر" },
    {
      key: "home.testimonials.item3.text",
      label: "نظر ۳ — متن",
      type: "textarea",
      default: "از طراحی سه‌بعدی تا نصب نهایی همه چیز شفاف بود. کیفیت متریال بالاتر از انتظار ما بود.",
    },
  ],
};
const HOME_BLOG: ContentGroup = {
  id: "home.blog",
  title: "صفحه اصلی — وبلاگ",
  items: [
    { key: "home.blog.eyebrow", label: "برچسب", default: "وبلاگ چیدمان" },
    { key: "home.blog.title", label: "عنوان", default: "دانش تخصصی" },
    { key: "home.blog.highlight", label: "عنوان طلایی", default: "دکوراسیون اداری" },
    {
      key: "home.blog.description",
      label: "توضیح",
      type: "textarea",
      default: "مقالات کاربردی درباره ارگونومی، انتخاب متریال و طراحی فضاهای کاری مدرن.",
    },
    { key: "home.blog.cta", label: "دکمه همه مقالات", default: "همه مقالات" },
    { key: "home.blog.readTimeSuffix", label: "متن زمان مطالعه", default: "دقیقه مطالعه" },
  ],
};
const HOME_CTA: ContentGroup = {
  id: "home.cta",
  title: "صفحه اصلی — بنر پایانی",
  items: [
    { key: "home.cta.badge", label: "برچسب", default: "مشاوره و بازدید رایگان" },
    { key: "home.cta.title", label: "عنوان (خط اول)", default: "فضای اداری خود را با" },
    { key: "home.cta.highlight", label: "واژه طلایی", default: "چیدمان" },
    { key: "home.cta.titleEnd", label: "عنوان (ادامه)", default: "بازطراحی کنید" },
    {
      key: "home.cta.description",
      label: "توضیح",
      type: "textarea",
      default:
        "کارشناسان ما آماده‌اند تا با بازدید از محل پروژه، پلان چیدمان و پیشنهاد فنی متناسب با بودجه شما ارائه دهند. تنها یک تماس فاصله دارید.",
    },
    { key: "home.cta.formLink", label: "دکمه فرم مشاوره", default: "فرم درخواست مشاوره" },
    {
      key: "home.cta.note",
      label: "یادداشت پایانی",
      type: "textarea",
      default: "پروژه‌های سازمانی با تیراژ بالای ۵۰ عدد، تخفیف ویژه دارند.",
    },
    { key: "home.cta.hoursPrefix", label: "پیش‌نویس ساعات پاسخگویی", default: "ساعات پاسخگویی:" },
  ],
};
/* ========================================================================= */
/* ۴) سرصفحه صفحات داخلی                                                     */
/* ========================================================================= */
const PAGE_PRODUCTS: ContentGroup = {
  id: "page.products",
  title: "صفحه محصولات (نمایشگاهی)",
  items: [
    { key: "page.products.eyebrow", label: "برچسب", default: "کاتالوگ محصولات" },
    { key: "page.products.title", label: "عنوان", default: "محصولات" },
    { key: "page.products.highlight", label: "عنوان طلایی", default: "مبلمان اداری چیدمان" },
    {
      key: "page.products.description",
      label: "توضیح",
      type: "textarea",
      default:
        "تمام محصولات این بخش به‌صورت سفارشی و بر اساس ابعاد، متریال و تیراژ پروژه شما تولید می‌شوند؛ به همین دلیل قیمت ثابتی نمایش داده نمی‌شود. برای دریافت استعلام قیمت و مشاوره فنی با کارشناسان ما تماس بگیرید.",
    },
    { key: "page.products.crumb", label: "عنوان در مسیر راهنما", default: "محصولات" },
    { key: "page.products.categoryEyebrow", label: "برچسب صفحه دسته‌بندی", default: "دسته‌بندی محصولات" },
    { key: "page.products.callForPrice", label: "متن جای قیمت", default: "تماس بگیرید" },
    { key: "page.products.empty", label: "پیام نبود محصول", default: "هنوز محصولی در این بخش ثبت نشده است." },
    {
      key: "page.products.countSuffix",
      label: "متن پس از تعداد محصولات",
      default: "محصول در کاتالوگ ثبت شده است",
    },
    {
      key: "page.products.categoryCountSuffix",
      label: "متن پس از تعداد در دسته‌بندی",
      default: "محصول در",
    },
    { key: "page.products.detailEyebrowFallback", label: "برچسب صفحه محصول (بدون دسته)", default: "محصولات" },
    { key: "page.products.featuredBadge", label: "صفحه محصول — نشان ویژه", default: "محصول ویژه" },
    { key: "page.products.codePrefix", label: "صفحه محصول — پیش‌واژه کد", default: "کد:" },
    { key: "page.products.materialLabel", label: "صفحه محصول — برچسب متریال", default: "متریال:" },
    { key: "page.products.dimensionsLabel", label: "صفحه محصول — برچسب ابعاد", default: "ابعاد:" },
    { key: "page.products.warrantyLabel", label: "صفحه محصول — برچسب گارانتی", default: "گارانتی:" },
    { key: "page.products.colorsLabel", label: "صفحه محصول — برچسب رنگ‌بندی", default: "رنگ‌بندی:" },
    {
      key: "page.products.customizable",
      label: "صفحه محصول — جمله قابل سفارشی‌سازی",
      default: "قابل سفارشی‌سازی بر اساس نیاز پروژه",
    },
    {
      key: "page.products.descTitle",
      label: "صفحه محصول — عنوان توضیحات کامل",
      default: "توضیحات کامل محصول",
    },
    { key: "page.products.tagsLabel", label: "صفحه محصول — برچسب تگ‌ها", default: "برچسب‌ها:" },
    { key: "page.products.relatedTitle", label: "صفحه محصول — عنوان محصولات مشابه", default: "محصولات مشابه" },
    { key: "page.products.relatedMoreCta", label: "صفحه محصول — لینک مشاهده بیشتر", default: "مشاهده بیشتر" },
    {
      key: "page.products.priceNote",
      label: "جعبه تماس — یادداشت بالای «تماس بگیرید»",
      default: "قیمت این محصول بر اساس ابعاد، متریال و تیراژ سفارش",
    },
    {
      key: "page.products.priceDesc",
      label: "جعبه تماس — توضیح",
      type: "textarea",
      default:
        "کارشناسان فروش ما در ساعات کاری آماده ارائه مشاوره فنی، ارسال نقشه پیشنهادی و اعلام قیمت نهایی هستند.",
    },
    { key: "page.products.inquiryCta", label: "جعبه تماس — دکمه ثبت درخواست", default: "ثبت درخواست استعلام قیمت" },
  ],
};
const PAGE_SHOP: ContentGroup = {
  id: "page.shop",
  title: "صفحه فروشگاه آنلاین",
  items: [
    { key: "page.shop.eyebrow", label: "برچسب", default: "فروشگاه آنلاین" },
    { key: "page.shop.title", label: "عنوان", default: "خرید آنلاین" },
    { key: "page.shop.highlight", label: "عنوان طلایی", default: "مبلمان اداری" },
    {
      key: "page.shop.description",
      label: "توضیح",
      type: "textarea",
      default:
        "در این بخش تنها محصولاتی نمایش داده می‌شوند که آماده فروش مستقیم هستند. اگر برای محصولی قیمت ثبت شده باشد می‌توانید آن را به سبد خرید اضافه کنید؛ در غیر این صورت گزینه «تماس بگیرید» نمایش داده می‌شود.",
    },
    { key: "page.shop.crumb", label: "عنوان در مسیر راهنما", default: "فروشگاه آنلاین" },
    { key: "page.shop.empty", label: "پیام نبود محصول", default: "هنوز محصولی برای فروش آنلاین ثبت نشده است." },
    { key: "page.shop.emptyTitle", label: "پیام خالی — عنوان", default: "هنوز کالایی برای فروش آنلاین ثبت نشده است" },
    {
      key: "page.shop.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default:
        "مدیر سایت می‌تواند از پنل مدیریت، محصول فروشگاهی همراه با قیمت و موجودی اضافه کند.",
    },
    { key: "page.shop.countSuffix", label: "متن پس از تعداد کالاها", default: "کالا در فروشگاه آنلاین" },
    { key: "page.shop.categoryCountSuffix", label: "متن پس از تعداد در دسته‌بندی", default: "کالا در" },
    { key: "page.shop.categoryTitlePrefix", label: "پیش‌واژه عنوان دسته‌بندی", default: "خرید" },
    { key: "page.shop.detailEyebrowFallback", label: "برچسب صفحه کالا (بدون دسته)", default: "فروشگاه آنلاین" },
    { key: "page.shop.detailTitlePrefix", label: "پیش‌واژه عنوان کالا (سئو)", default: "خرید" },
    { key: "page.shop.stockLabel", label: "صفحه کالا — نشان موجود", default: "موجود" },
    { key: "page.shop.soldOutBadge", label: "صفحه کالا — نشان ناموجود", default: "ناموجود" },
    { key: "page.shop.featuredBadge", label: "صفحه کالا — نشان پرفروش", default: "پرفروش" },
    {
      key: "page.shop.descTitle",
      label: "صفحه کالا — عنوان معرفی کامل",
      default: "معرفی کامل کالا",
    },
    { key: "page.shop.unitLabel", label: "صفحه کالا — برچسب واحد فروش", default: "واحد فروش" },
    { key: "page.shop.relatedTitle", label: "صفحه کالا — عنوان کالاهای مرتبط", default: "کالاهای مرتبط" },
    { key: "page.shop.perk1.icon", label: "مزیت ۱ — آیکون", default: "Wallet" },
    { key: "page.shop.perk1.title", label: "مزیت ۱ — عنوان", default: "پرداخت امن" },
    { key: "page.shop.perk1.desc", label: "مزیت ۱ — توضیح", default: "درگاه بانکی معتبر" },
    { key: "page.shop.perk2.icon", label: "مزیت ۲ — آیکون", default: "Truck" },
    { key: "page.shop.perk2.title", label: "مزیت ۲ — عنوان", default: "ارسال سریع" },
    { key: "page.shop.perk2.desc", label: "مزیت ۲ — توضیح", default: "تهران ۴۸ ساعته" },
    { key: "page.shop.perk3.icon", label: "مزیت ۳ — آیکون", default: "Undo2" },
    { key: "page.shop.perk3.title", label: "مزیت ۳ — عنوان", default: "۷ روز ضمانت بازگشت" },
    { key: "page.shop.perk3.desc", label: "مزیت ۳ — توضیح", default: "در صورت مغایرت کالا" },
    { key: "page.shop.perk4.icon", label: "مزیت ۴ — آیکون", default: "ShieldCheck" },
    { key: "page.shop.perk4.title", label: "مزیت ۴ — عنوان", default: "اصالت کالا" },
    { key: "page.shop.perk4.desc", label: "مزیت ۴ — توضیح", default: "تولید مستقیم چیدمان" },
  ],
};
const PAGE_PROJECTS: ContentGroup = {
  id: "page.projects",
  title: "صفحه پروژه‌ها",
  items: [
    { key: "page.projects.eyebrow", label: "برچسب", default: "نمونه‌کارها" },
    { key: "page.projects.title", label: "عنوان", default: "پروژه های" },
    { key: "page.projects.highlight", label: "عنوان طلایی", default: "اجرا شده" },
    {
      key: "page.projects.description",
      label: "توضیح",
      type: "textarea",
      default: "مجموعه‌ای از پروژه‌های سازمانی که توسط تیم طراحی و اجرای چیدمان تحویل داده شده است.",
    },
    { key: "page.projects.crumb", label: "عنوان در مسیر راهنما", default: "پروژه ها" },
    { key: "page.projects.detailEyebrow", label: "برچسب صفحه پروژه", default: "پروژه اجرا شده" },
    { key: "page.projects.empty", label: "پیام نبود پروژه", default: "هنوز پروژه‌ای ثبت نشده است." },
    { key: "page.projects.emptyTitle", label: "پیام خالی — عنوان", default: "هنوز پروژه‌ای ثبت نشده است" },
    {
      key: "page.projects.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default:
        "مدیر سایت می‌تواند از پنل مدیریت، پروژه‌های اجرا شده را با تصویر، کارفرما، متراژ و توضیحات کامل اضافه کند.",
    },
    { key: "page.projects.countSuffix", label: "متن پس از تعداد پروژه‌ها", default: "پروژه ثبت شده است" },
    { key: "page.projects.detailsCta", label: "لینک جزئیات روی کارت", default: "جزئیات" },
    { key: "page.projects.clientLabel", label: "صفحه پروژه — برچسب کارفرما", default: "کارفرما" },
    { key: "page.projects.locationLabel", label: "صفحه پروژه — برچسب موقعیت", default: "موقعیت" },
    { key: "page.projects.areaLabel", label: "صفحه پروژه — برچسب متراژ", default: "متراژ" },
    { key: "page.projects.yearLabel", label: "صفحه پروژه — برچسب سال اجرا", default: "سال اجرا" },
    { key: "page.projects.servicesLabel", label: "صفحه پروژه — برچسب خدمات اجرا شده", default: "خدمات اجرا شده:" },
    { key: "page.projects.contentTitle", label: "صفحه پروژه — عنوان شرح پروژه", default: "شرح پروژه" },
    { key: "page.projects.galleryTitle", label: "صفحه پروژه — عنوان گالری", default: "گالری تصاویر پروژه" },
    { key: "page.projects.similarCta", label: "صفحه پروژه — دکمه مشاوره", default: "مشاوره برای پروژه مشابه" },
    {
      key: "page.projects.backCta",
      label: "صفحه پروژه — دکمه بازگشت",
      default: "بازگشت به همه پروژه‌ها",
    },
    { key: "page.projects.othersTitle", label: "صفحه پروژه — عنوان پروژه‌های دیگر", default: "پروژه‌های دیگر" },
  ],
};
const PAGE_BLOG: ContentGroup = {
  id: "page.blog",
  title: "صفحه وبلاگ",
  items: [
    { key: "page.blog.eyebrow", label: "برچسب", default: "مجله چیدمان" },
    { key: "page.blog.title", label: "عنوان", default: "وبلاگ" },
    { key: "page.blog.highlight", label: "عنوان طلایی", default: "تخصصی" },
    {
      key: "page.blog.description",
      label: "توضیح",
      type: "textarea",
      default:
        "راهنماها و تجربه‌های تیم طراحی چیدمان درباره فضاهای کاری، ارگونومی و انتخاب مبلمان اداری.",
    },
    { key: "page.blog.crumb", label: "عنوان در مسیر راهنما", default: "وبلاگ" },
    { key: "page.blog.detailEyebrow", label: "برچسب پیش‌فرض مقاله", default: "مقاله" },
    { key: "page.blog.empty", label: "پیام نبود مقاله", default: "هنوز مقاله‌ای منتشر نشده است." },
    { key: "page.blog.allChip", label: "دکمه همه مقالات", default: "همه مقالات" },
    { key: "page.blog.emptyTitle", label: "پیام خالی — عنوان", default: "هنوز مقاله‌ای منتشر نشده است" },
    {
      key: "page.blog.emptyInCategory",
      label: "پیام خالی — عنوان در دسته",
      default: "در این دسته مقاله‌ای یافت نشد",
    },
    {
      key: "page.blog.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default: "مقالات آموزشی و راهنمای خرید به زودی از پنل مدیریت منتشر خواهند شد.",
    },
    { key: "page.blog.countSuffix", label: "متن پس از تعداد مقالات", default: "مقاله" },
    { key: "page.blog.inCategoryPrefix", label: "پیش‌واژه نام دسته", default: "در دسته" },
    { key: "page.blog.readTimeSuffix", label: "متن پس از زمان مطالعه", default: "دقیقه مطالعه" },
    { key: "page.blog.readCta", label: "لینک خواندن روی کارت", default: "خواندن" },
    { key: "page.blog.tagsTitle", label: "عنوان موضوعات پرطرفدار", default: "موضوعات پرطرفدار:" },
    { key: "page.blog.authorFallback", label: "نام نویسنده پیش‌فرض", default: "تیم محتوای چیدمان" },
    { key: "page.blog.viewsSuffix", label: "متن پس از تعداد بازدید", default: "بازدید" },
    { key: "page.blog.tagsLabel", label: "برچسب فهرست تگ‌ها", default: "برچسب‌ها:" },
    { key: "page.blog.consultCta", label: "دکمه مشاوره در مقاله", default: "مشاوره تخصصی رایگان" },
    { key: "page.blog.backCta", label: "دکمه بازگشت به وبلاگ", default: "بازگشت به وبلاگ" },
    { key: "page.blog.asideTitle", label: "کارت کنار مقاله — عنوان", default: "مشاوره سریع" },
    {
      key: "page.blog.asideDesc",
      label: "کارت کنار مقاله — توضیح",
      type: "textarea",
      default:
        "برای طراحی و اجرای فضای اداری خود با کارشناسان چیدمان تماس بگیرید؛ بازدید و اندازه‌برداری رایگان است.",
    },
    { key: "page.blog.relatedTitle", label: "عنوان مقالات مرتبط", default: "مقالات مرتبط" },
  ],
};
const PAGE_VIDEOS: ContentGroup = {
  id: "page.videos",
  title: "صفحه ویدیو",
  items: [
    { key: "page.videos.eyebrow", label: "برچسب", default: "گالری ویدیو" },
    { key: "page.videos.title", label: "عنوان", default: "ویدیوهای" },
    { key: "page.videos.highlight", label: "عنوان طلایی", default: "چیدمان" },
    {
      key: "page.videos.description",
      label: "توضیح",
      type: "textarea",
      default: "از خط تولید کارخانه تا لحظه تحویل پروژه؛ کیفیت ساخت و اجرای ما را ببینید.",
    },
    { key: "page.videos.crumb", label: "عنوان در مسیر راهنما", default: "ویدیو" },
    { key: "page.videos.empty", label: "پیام نبود ویدیو", default: "هنوز ویدیویی ثبت نشده است." },
    { key: "page.videos.emptyTitle", label: "پیام خالی — عنوان", default: "هنوز ویدیویی منتشر نشده است" },
    {
      key: "page.videos.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default:
        "مدیر سایت می‌تواند لینک ویدیوهای آپارات، یوتیوب یا فایل mp4 را از پنل مدیریت اضافه کند. برای دیدن نمونه کارها می‌توانید با ما تماس بگیرید.",
    },
    { key: "page.videos.countSuffix", label: "متن پس از تعداد ویدیوها", default: "ویدیو" },
  ],
};
const PAGE_CATALOG: ContentGroup = {
  id: "page.catalog",
  title: "صفحه کاتالوگ",
  items: [
    { key: "page.catalog.eyebrow", label: "برچسب", default: "فایل‌های دانلودی" },
    { key: "page.catalog.title", label: "عنوان", default: "کاتالوگ" },
    { key: "page.catalog.highlight", label: "عنوان طلایی", default: "محصولات" },
    {
      key: "page.catalog.description",
      label: "توضیح",
      type: "textarea",
      default:
        "کاتالوگ‌های تخصصی چیدمان شامل ابعاد استاندارد، متریال و کدهای محصول برای انتخاب دقیق‌تر.",
    },
    { key: "page.catalog.crumb", label: "عنوان در مسیر راهنما", default: "کاتالوگ" },
    { key: "page.catalog.download", label: "دکمه دانلود", default: "دانلود کاتالوگ" },
    { key: "page.catalog.empty", label: "پیام نبود کاتالوگ", default: "هنوز کاتالوگی بارگذاری نشده است." },
    {
      key: "page.catalog.emptyTitle",
      label: "پیام خالی — عنوان",
      default: "کاتالوگی برای دانلود ثبت نشده است",
    },
    {
      key: "page.catalog.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default:
        "برای دریافت کاتالوگ و لیست قیمت سفارشی می‌توانید با کارشناسان ما تماس بگیرید؛ کاتالوگ اختصاصی هر دسته برای شما ارسال می‌شود.",
    },
    { key: "page.catalog.emptyCta", label: "پیام خالی — دکمه تماس", default: "درخواست کاتالوگ" },
    { key: "page.catalog.pagesSuffix", label: "متن پس از تعداد صفحه", default: "صفحه" },
    { key: "page.catalog.downloadsSuffix", label: "متن پس از تعداد دانلود", default: "دانلود" },
  ],
};
const PAGE_SERVICES: ContentGroup = {
  id: "page.services",
  title: "صفحه خدمات",
  items: [
    { key: "page.services.eyebrow", label: "برچسب", default: "از ایده تا تحویل" },
    { key: "page.services.title", label: "عنوان", default: "خدمات" },
    { key: "page.services.highlight", label: "عنوان طلایی", default: "چیدمان" },
    {
      key: "page.services.description",
      label: "توضیح",
      type: "textarea",
      default: "یک تیم واحد برای طراحی، ساخت، حمل و نصب؛ بدون واسطه و با گارانتی کتبی.",
    },
    { key: "page.services.crumb", label: "عنوان در مسیر راهنما", default: "خدمات" },
    { key: "page.services.detailEyebrow", label: "برچسب صفحه خدمت", default: "خدمات چیدمان" },
    { key: "page.services.empty", label: "پیام نبود خدمت", default: "هنوز خدمتی ثبت نشده است." },
    { key: "page.services.emptyTitle", label: "پیام خالی — عنوان", default: "هنوز خدمتی ثبت نشده است" },
    {
      key: "page.services.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default:
        "مدیر سایت می‌تواند از پنل مدیریت، خدمات مجموعه را با آیکون، عنوان و توضیح اضافه کند.",
    },
    { key: "page.services.detailCta", label: "لینک جزئیات روی کارت", default: "جزئیات خدمت" },
    { key: "page.services.benefit1", label: "مزیت ۱ در صفحه خدمت", default: "بازدید و اندازه‌برداری رایگان در تهران و حومه" },
    { key: "page.services.benefit2", label: "مزیت ۲ در صفحه خدمت", default: "پیش‌فاکتور رسمی و شفاف بدون هزینه پنهان" },
    { key: "page.services.benefit3", label: "مزیت ۳ در صفحه خدمت", default: "تولید در کارخانه اختصاصی، بدون واسطه" },
    { key: "page.services.benefit4", label: "مزیت ۴ در صفحه خدمت", default: "گارانتی کتبی و خدمات پس از فروش" },
    {
      key: "page.services.detailFallback",
      label: "متن پیش‌فرض صفحه خدمت (وقتی توضیح کامل ثبت نشده)",
      type: "textarea",
      default:
        "تیم چیدمان با بیش از ۱۸ سال سابقه در طراحی و اجرای فضاهای اداری، این خدمت را با نظارت کارشناس فنی، متریال درجه یک و زمان‌بندی مشخص انجام می‌دهد. برای دریافت مشاوره و برآورد هزینه، کافی است پلان یا ابعاد فضای خود را برای ما ارسال کنید.",
    },
    { key: "page.services.detailPhoneCta", label: "دکمه درخواست خدمت", default: "درخواست این خدمت" },
    { key: "page.services.detailBackCta", label: "دکمه بازگشت به خدمات", default: "همه خدمات" },
    { key: "page.services.othersTitle", label: "عنوان فهرست سایر خدمات", default: "سایر خدمات" },
    {
      key: "page.services.asidePhoneTitle",
      label: "کارت تلفن کنار صفحه — عنوان",
      default: "مشاوره تلفنی و استعلام قیمت",
    },
    {
      key: "page.services.helpTitle",
      label: "کارت راهنما — عنوان",
      default: "نمی‌دانید کدام خدمت مناسب پروژه شماست؟",
    },
    {
      key: "page.services.helpDesc",
      label: "کارت راهنما — توضیح",
      type: "textarea",
      default:
        "شماره تماس ما را بگیرید؛ کارشناس فنی پس از بررسی پلان، بهترین ترکیب خدمات و برآورد هزینه را اعلام می‌کند.",
    },
  ],
};
const PAGE_CONTACT: ContentGroup = {
  id: "page.contact",
  title: "صفحه تماس با ما",
  items: [
    { key: "page.contact.eyebrow", label: "برچسب", default: "ارتباط با چیدمان" },
    { key: "page.contact.title", label: "عنوان", default: "تماس" },
    { key: "page.contact.highlight", label: "عنوان طلایی", default: "با ما" },
    {
      key: "page.contact.description",
      label: "توضیح",
      type: "textarea",
      default: "برای استعلام قیمت، مشاوره فنی یا هماهنگی بازدید رایگان با ما در ارتباط باشید.",
    },
    { key: "page.contact.crumb", label: "عنوان در مسیر راهنما", default: "تماس با ما" },
    { key: "page.contact.formTitle", label: "عنوان فرم", default: "ارسال پیام" },
    {
      key: "page.contact.formDesc",
      label: "توضیح فرم",
      type: "textarea",
      default: "پیام شما در اسرع وقت توسط کارشناسان ما بررسی و پاسخ داده می‌شود.",
    },
    { key: "page.contact.formSubmit", label: "دکمه ارسال", default: "ارسال پیام" },
    { key: "page.contact.formSending", label: "دکمه ارسال — حالت انتظار", default: "در حال ارسال…" },
    { key: "page.contact.formNameLabel", label: "فرم — برچسب نام", default: "نام و نام خانوادگی" },
    { key: "page.contact.formNamePlaceholder", label: "فرم — راهنمای نام", default: "مثلاً علی محمدی" },
    { key: "page.contact.formPhoneLabel", label: "فرم — برچسب شماره تماس", default: "شماره تماس" },
    { key: "page.contact.formPhonePlaceholder", label: "فرم — راهنمای شماره تماس", default: "09120000000" },
    { key: "page.contact.formEmailLabel", label: "فرم — برچسب ایمیل", default: "ایمیل (اختیاری)" },
    { key: "page.contact.formEmailPlaceholder", label: "فرم — راهنمای ایمیل", default: "you@example.com" },
    { key: "page.contact.formSubjectLabel", label: "فرم — برچسب موضوع", default: "موضوع درخواست" },
    { key: "page.contact.formSubject1", label: "فرم — موضوع ۱", default: "استعلام قیمت محصول" },
    { key: "page.contact.formSubject2", label: "فرم — موضوع ۲", default: "درخواست بازدید و مشاوره" },
    { key: "page.contact.formSubject3", label: "فرم — موضوع ۳", default: "طراحی و اجرای پروژه" },
    { key: "page.contact.formSubject4", label: "فرم — موضوع ۴", default: "خدمات پس از فروش" },
    { key: "page.contact.formSubject5", label: "فرم — موضوع ۵", default: "همکاری و نمایندگی" },
    { key: "page.contact.formSubject6", label: "فرم — موضوع ۶", default: "سایر موارد" },
    { key: "page.contact.formMessageLabel", label: "فرم — برچسب متن پیام", default: "متن پیام" },
    {
      key: "page.contact.formMessagePlaceholder",
      label: "فرم — راهنمای متن پیام",
      type: "textarea",
      default:
        "متراژ فضا، تعداد پرسنل، محصولات مورد نیاز و زمان اجرای مورد انتظار خود را بنویسید.",
    },
    { key: "page.contact.formDoneTitle", label: "فرم — عنوان پس از ارسال", default: "پیام شما با موفقیت ثبت شد" },
    {
      key: "page.contact.formDoneDesc",
      label: "فرم — توضیح پس از ارسال",
      type: "textarea",
      default:
        "کارشناسان ما در نخستین ساعت کاری با شما تماس می‌گیرند. برای پیگیری سریع‌تر می‌توانید تلفنی هم در تماس باشید.",
    },
    { key: "page.contact.formAgain", label: "فرم — دکمه ارسال پیام جدید", default: "ارسال پیام جدید" },
    {
      key: "page.contact.formToastSuccess",
      label: "فرم — پیام موفقیت (نوتیف)",
      default: "پیام شما ثبت شد؛ به زودی تماس می‌گیریم",
    },
    { key: "page.contact.formError", label: "فرم — خطای ارسال", default: "ارسال پیام انجام نشد" },
    {
      key: "page.contact.formNetworkError",
      label: "فرم — خطای ارتباط با سرور",
      default: "ارتباط با سرور برقرار نشد",
    },
    { key: "page.contact.formSuccess", label: "پیام موفقیت", default: "پیام شما با موفقیت ارسال شد." },
    { key: "page.contact.mapTitle", label: "عنوان نقشه", default: "موقعیت روی نقشه" },
    { key: "page.contact.phoneLabel", label: "برچسب کارت تلفن", default: "تلفن فروش" },
    { key: "page.contact.mobileLabel", label: "برچسب کارت همراه", default: "همراه / واتساپ" },
    { key: "page.contact.emailLabel", label: "برچسب کارت ایمیل", default: "ایمیل" },
    { key: "page.contact.hoursLabel", label: "برچسب کارت ساعات کاری", default: "ساعات کاری" },
    { key: "page.contact.addressTitle", label: "عنوان کارت نشانی", default: "آدرس شوروم" },
    { key: "page.contact.socialTitle", label: "عنوان کارت شبکه‌های اجتماعی", default: "شبکه‌های اجتماعی" },
  ],
};
const PAGE_ORDER: ContentGroup = {
  id: "page.order",
  title: "سبد خرید، تسویه و پیگیری",
  items: [
    { key: "page.cart.eyebrow", label: "سبد — برچسب", default: "فروشگاه آنلاین" },
    { key: "page.cart.title", label: "سبد — عنوان", default: "سبد خرید" },
    {
      key: "page.cart.description",
      label: "سبد — توضیح",
      type: "textarea",
      default: "کالاهای انتخابی خود را بررسی، تعداد را اصلاح و سپس فرآیند خرید را تکمیل کنید.",
    },
    { key: "page.cart.crumb", label: "سبد — مسیر راهنما", default: "سبد خرید" },
    { key: "page.cart.empty", label: "سبد — پیام خالی", default: "سبد خرید شما خالی است." },
    { key: "page.checkout.eyebrow", label: "تسویه — برچسب", default: "فروشگاه آنلاین" },
    { key: "page.checkout.title", label: "تسویه — عنوان", default: "تسویه حساب" },
    {
      key: "page.checkout.description",
      label: "تسویه — توضیح",
      type: "textarea",
      default: "اطلاعات گیرنده و نشانی تحویل را وارد کنید. ثبت سفارش نیازی به عضویت ندارد.",
    },
    { key: "page.checkout.crumb", label: "تسویه — مسیر راهنما", default: "تسویه حساب" },
    { key: "page.track.eyebrow", label: "پیگیری — برچسب", default: "خدمات پس از فروش" },
    { key: "page.track.title", label: "پیگیری — عنوان", default: "پیگیری سفارش" },
    {
      key: "page.track.description",
      label: "پیگیری — توضیح",
      type: "textarea",
      default: "با وارد کردن شماره سفارش و شماره همراه، وضعیت لحظه‌ای سفارش خود را ببینید.",
    },
    { key: "page.track.crumb", label: "پیگیری — مسیر راهنما", default: "پیگیری سفارش" },
    { key: "page.account.eyebrow", label: "حساب کاربری — برچسب", default: "حساب کاربری" },
    { key: "page.account.crumb", label: "حساب کاربری — مسیر راهنما", default: "حساب کاربری" },
    { key: "page.account.roleFallback", label: "حساب کاربری — عنوان نقش پیش‌فرض", default: "کاربر" },
    { key: "page.notfound.title", label: "صفحه ۴۰۴ — عنوان", default: "این صفحه پیدا نشد" },
    {
      key: "cart.loading",
      label: "سبد — پیام در حال خواندن",
      default: "در حال خواندن سبد خرید…",
    },
    { key: "cart.emptyTitle", label: "سبد — عنوان خالی", default: "سبد خرید شما خالی است" },
    {
      key: "cart.emptyDesc",
      label: "سبد — توضیح خالی",
      type: "textarea",
      default:
        "کالاهای آماده فروش در بخش فروشگاه آنلاین قرار دارند. برای محصولات سفارشی‌سازی شده (پارتیشن، میز کنفرانس و…) قیمت به صورت تلفنی استعلام می‌شود.",
    },
    { key: "cart.emptyShopCta", label: "سبد — دکمه فروشگاه", default: "رفتن به فروشگاه آنلاین" },
    { key: "cart.unitPricePrefix", label: "سبد — پیش‌واژه قیمت واحد", default: "قیمت واحد:" },
    { key: "cart.increaseAria", label: "سبد — توضیح دکمه افزایش", default: "افزایش تعداد" },
    { key: "cart.decreaseAria", label: "سبد — توضیح دکمه کاهش", default: "کاهش تعداد" },
    { key: "cart.removeAria", label: "سبد — توضیح دکمه حذف", default: "حذف از سبد خرید" },
    { key: "cart.rowTotalLabel", label: "سبد — برچسب جمع ردیف", default: "جمع ردیف" },
    { key: "cart.clearAll", label: "سبد — دکمه خالی کردن کل سبد", default: "خالی کردن کل سبد خرید" },
    { key: "cart.summaryTitle", label: "سبد — عنوان خلاصه سفارش", default: "خلاصه سفارش" },
    { key: "cart.itemsCountLabel", label: "سبد — برچسب تعداد اقلام", default: "تعداد اقلام" },
    { key: "cart.itemsCountSuffix", label: "سبد — پس‌واژه تعداد", default: "عدد" },
    { key: "cart.subtotalLabel", label: "برچسب جمع کالاها", default: "جمع کالاها" },
    { key: "cart.shippingLabel", label: "برچسب هزینه ارسال", default: "هزینه ارسال" },
    { key: "cart.shippingNote", label: "متن هزینه ارسال", default: "پس از بررسی اعلام می‌شود" },
    { key: "cart.payableLabel", label: "برچسب مبلغ قابل پرداخت", default: "مبلغ قابل پرداخت" },
    { key: "cart.checkoutCta", label: "سبد — دکمه ادامه خرید", default: "ادامه فرآیند خرید" },
    { key: "cart.addMoreCta", label: "سبد — دکمه افزودن کالا", default: "افزودن کالای بیشتر" },
    {
      key: "cart.trustNote",
      label: "سبد — یادداشت اعتماد",
      type: "textarea",
      default: "پرداخت امن، ارسال به سراسر کشور و ۷ روز ضمانت بازگشت در صورت مغایرت کالا.",
    },
    { key: "checkout.recipientTitle", label: "تسویه — عنوان اطلاعات گیرنده", default: "اطلاعات گیرنده" },
    { key: "checkout.fullNameLabel", label: "تسویه — برچسب نام گیرنده", default: "نام و نام خانوادگی" },
    { key: "checkout.fullNamePlaceholder", label: "تسویه — راهنمای نام گیرنده", default: "مثلاً علی محمدی" },
    { key: "checkout.phoneLabel", label: "تسویه — برچسب همراه", default: "شماره همراه" },
    { key: "checkout.phonePlaceholder", label: "تسویه — راهنمای همراه", default: "۰۹۱۲۰۰۰۰۰۰۰" },
    { key: "checkout.emailLabel", label: "تسویه — برچسب ایمیل", default: "ایمیل (اختیاری)" },
    { key: "checkout.emailPlaceholder", label: "تسویه — راهنمای ایمیل", default: "name@example.com" },
    { key: "checkout.postalCodeLabel", label: "تسویه — برچسب کد پستی", default: "کد پستی (اختیاری)" },
    { key: "checkout.postalCodePlaceholder", label: "تسویه — راهنمای کد پستی", default: "۱۰ رقم" },
    { key: "checkout.addressTitle", label: "تسویه — عنوان نشانی تحویل", default: "نشانی تحویل" },
    { key: "checkout.provinceLabel", label: "تسویه — برچسب استان", default: "استان" },
    { key: "checkout.cityLabel", label: "تسویه — برچسب شهر", default: "شهر" },
    { key: "checkout.cityPlaceholder", label: "تسویه — راهنمای شهر", default: "مثلاً تهران" },
    { key: "checkout.addressLabel", label: "تسویه — برچسب نشانی کامل", default: "نشانی کامل" },
    { key: "checkout.addressPlaceholder", label: "تسویه — راهنمای نشانی", default: "خیابان، کوچه، پلاک، طبقه و واحد" },
    { key: "checkout.noteLabel", label: "تسویه — برچسب توضیحات سفارش", default: "توضیحات سفارش (اختیاری)" },
    { key: "checkout.notePlaceholder", label: "تسویه — راهنمای توضیحات", default: "ساعت مناسب تحویل، رنگ درخواستی و…" },
    { key: "checkout.paymentTitle", label: "تسویه — عنوان روش پرداخت", default: "روش پرداخت" },
    {
      key: "checkout.paymentTransferDesc",
      label: "تسویه — توضیح کارت به کارت",
      type: "textarea",
      default: "کارت به کارت یا واریز به حساب شرکت",
    },
    { key: "checkout.paymentCodDesc", label: "تسویه — توضیح پرداخت در محل", default: "پرداخت هنگام تحویل (ویژه تهران)" },
    { key: "checkout.paymentOnlineDesc", label: "تسویه — توضیح درگاه بانکی", default: "درگاه بانکی — به زودی فعال می‌شود" },
    { key: "checkout.orderSummaryTitle", label: "تسویه — عنوان سفارش شما", default: "سفارش شما" },
    { key: "checkout.orderSummarySuffix", label: "تسویه — پس‌واژه تعداد قلم", default: "قلم" },
    { key: "checkout.submitCta", label: "تسویه — دکمه ثبت نهایی", default: "ثبت نهایی سفارش" },
    { key: "checkout.error", label: "تسویه — خطای ثبت سفارش", default: "ثبت سفارش انجام نشد" },
    {
      key: "checkout.toastSuccess",
      label: "تسویه — پیام موفقیت",
      default: "سفارش شما با موفقیت ثبت شد",
    },
    {
      key: "checkout.finalNote",
      label: "تسویه — یادداشت پایانی",
      type: "textarea",
      default:
        "پس از ثبت سفارش، شماره پیگیری برای شما نمایش داده می‌شود و کارشناسان ما جهت هماهنگی ارسال و پرداخت با شما تماس می‌گیرند.",
    },
    {
      key: "checkout.needItemsTitle",
      label: "تسویه — عنوان سبد خالی",
      default: "برای تسویه حساب ابتدا کالایی انتخاب کنید",
    },
    { key: "checkout.needItemsCta", label: "تسویه — دکمه مشاهده فروشگاه", default: "مشاهده فروشگاه آنلاین" },
    { key: "track.numberLabel", label: "پیگیری — برچسب شماره سفارش", default: "شماره سفارش" },
    { key: "track.numberPlaceholder", label: "پیگیری — راهنمای شماره سفارش", default: "CHD-000000-0000" },
    { key: "track.phoneLabel", label: "پیگیری — برچسب همراه", default: "شماره همراه سفارش‌دهنده" },
    { key: "track.phonePlaceholder", label: "پیگیری — راهنمای همراه", default: "۰۹۱۲۰۰۰۰۰۰۰" },
    { key: "track.submitCta", label: "پیگیری — دکمه پیگیری", default: "پیگیری" },
    { key: "track.notFound", label: "پیگیری — خطای یافت نشد", default: "سفارش یافت نشد" },
    { key: "track.networkError", label: "پیگیری — خطای ارتباط", default: "ارتباط با سرور برقرار نشد" },
    { key: "track.orderNumberLabel", label: "پیگیری — برچسب شماره سفارش (نتیجه)", default: "شماره سفارش" },
    { key: "track.dateLabel", label: "پیگیری — برچسب تاریخ ثبت", default: "تاریخ ثبت:" },
    { key: "track.paymentLabel", label: "پیگیری — برچسب روش پرداخت", default: "روش پرداخت:" },
    { key: "track.recipientLabel", label: "پیگیری — برچسب گیرنده", default: "گیرنده:" },
    { key: "track.destinationLabel", label: "پیگیری — برچسب مقصد", default: "مقصد:" },
    { key: "track.trackingCodeLabel", label: "پیگیری — برچسب کد رهگیری", default: "کد رهگیری مرسوله:" },
    { key: "track.addressLabel", label: "پیگیری — برچسب نشانی", default: "نشانی:" },
    { key: "track.itemsTitle", label: "پیگیری — عنوان اقلام سفارش", default: "اقلام سفارش" },
    { key: "track.totalLabel", label: "پیگیری — برچسب مبلغ کل", default: "مبلغ کل سفارش" },
  ],
};

const PAGE_ERRORS: ContentGroup = {
  id: "page.errors",
  title: "صفحات ۴۰۴ و خطا",
  items: [
    { key: "page.notfound.title", label: "صفحه ۴۰۴ — عنوان", default: "این صفحه پیدا نشد" },
    {
      key: "page.notfound.desc",
      label: "صفحه ۴۰۴ — توضیح",
      type: "textarea",
      default:
        "ممکن است آدرس تغییر کرده یا محصول مورد نظر حذف شده باشد. از میان‌برهای زیر ادامه دهید یا با کارشناسان ما تماس بگیرید.",
    },
    { key: "page.notfound.homeCta", label: "صفحه ۴۰۴ — دکمه بازگشت", default: "بازگشت به صفحه اصلی" },
    { key: "page.notfound.linkProducts", label: "میان‌بر ۴۰۴ — محصولات", default: "محصولات" },
    { key: "page.notfound.linkShop", label: "میان‌بر ۴۰۴ — فروشگاه", default: "فروشگاه آنلاین" },
    { key: "page.notfound.linkProjects", label: "میان‌بر ۴۰۴ — پروژه‌ها", default: "پروژه‌ها" },
    { key: "page.notfound.linkCatalog", label: "میان‌بر ۴۰۴ — کاتالوگ", default: "کاتالوگ" },
    { key: "page.notfound.linkBlog", label: "میان‌بر ۴۰۴ — وبلاگ", default: "وبلاگ" },
    { key: "page.notfound.linkContact", label: "میان‌بر ۴۰۴ — تماس با ما", default: "تماس با ما" },
    { key: "page.error.title", label: "صفحه خطا — عنوان", default: "خطای غیرمنتظره‌ای رخ داد" },
    {
      key: "page.error.desc",
      label: "صفحه خطا — توضیح",
      type: "textarea",
      default:
        "لطفاً چند لحظه بعد دوباره تلاش کنید. اگر مشکل ادامه داشت، با کارشناسان ما تماس بگیرید تا سفارش شما به صورت تلفنی پیگیری شود.",
    },
    { key: "page.error.retryCta", label: "صفحه خطا — دکمه تلاش مجدد", default: "تلاش مجدد" },
    { key: "page.error.homeCta", label: "صفحه خطا — دکمه بازگشت به خانه", default: "بازگشت به صفحه اصلی" },
  ],
};

const STATS: ContentGroup = {
  id: "stats",
  title: "آمار برند (صفحات داخلی)",
  description: "چهار عدد آماری که در سرصفحه صفحه پروژه‌ها و خدمات نمایش داده می‌شود.",
  items: [
    { key: "stats.item1.value", label: "آمار ۱ — عدد", default: "۱۸+" },
    { key: "stats.item1.label", label: "آمار ۱ — عنوان", default: "سال سابقه تولید" },
    { key: "stats.item2.value", label: "آمار ۲ — عدد", default: "۲۴۰۰+" },
    { key: "stats.item2.label", label: "آمار ۲ — عنوان", default: "پروژه اجرا شده" },
    { key: "stats.item3.value", label: "آمار ۳ — عدد", default: "۹۶٪" },
    { key: "stats.item3.label", label: "آمار ۳ — عنوان", default: "رضایت کارفرمایان" },
    { key: "stats.item4.value", label: "آمار ۴ — عدد", default: "۳۶ ماه" },
    { key: "stats.item4.label", label: "آمار ۴ — عنوان", default: "گارانتی محصولات" },
  ],
};
/* ========================================================================= */
/* ۵) فوتر و صفحات قانونی                                                    */
/* ========================================================================= */
const FOOTER: ContentGroup = {
  id: "footer",
  title: "فوتر سایت",
  items: [
    {
      key: "footer.intro",
      label: "متن معرفی",
      type: "textarea",
      default:
        "چیدمان با تکیه بر کارخانه اختصاصی و تیم طراحی داخلی، از مرحله ایده تا نصب نهایی همراه شماست؛ مبلمان اداری با دوام، ارگونومیک و متناسب با هویت سازمان شما.",
    },
    { key: "footer.trust1.icon", label: "نشان ۱ — آیکون", default: "ShieldCheck" },
    { key: "footer.trust1", label: "نشان ۱", default: "گارانتی رسمی" },
    { key: "footer.trust2.icon", label: "نشان ۲ — آیکون", default: "Truck" },
    { key: "footer.trust2", label: "نشان ۲", default: "ارسال و نصب" },
    { key: "footer.trust3.icon", label: "نشان ۳ — آیکون", default: "Headphones" },
    { key: "footer.trust3", label: "نشان ۳", default: "مشاوره تخصصی" },
    { key: "footer.trust4.icon", label: "نشان ۴ — آیکون", default: "Factory" },
    { key: "footer.trust4", label: "نشان ۴", default: "تولید داخلی" },
    { key: "footer.col1Title", label: "عنوان ستون اول", default: "دسته‌بندی محصولات" },
    { key: "footer.col2Title", label: "عنوان ستون دوم", default: "دسترسی سریع" },
    { key: "footer.col3Title", label: "عنوان ستون سوم", default: "تماس با چیدمان" },
    { key: "footer.cta", label: "دکمه مشاوره", default: "درخواست مشاوره رایگان" },
    { key: "footer.copyright", label: "متن کپی‌رایت", default: "تمامی حقوق محفوظ است." },
    { key: "footer.privacy", label: "لینک حریم خصوصی", default: "حریم خصوصی" },
    { key: "footer.terms", label: "لینک شرایط استفاده", default: "شرایط استفاده" },
  ],
};
const LEGAL: ContentGroup = {
  id: "legal",
  title: "صفحات حریم خصوصی و شرایط",
  description: "محتوای این دو صفحه را می‌توانید کامل بازنویسی کنید (پشتیبانی از چند پاراگراف).",
  items: [
    { key: "legal.privacy.eyebrow", label: "حریم خصوصی — برچسب", default: "سیاست‌های سایت" },
    { key: "legal.privacy.title", label: "حریم خصوصی — عنوان", default: "حریم خصوصی" },
    {
      key: "legal.privacy.body",
      label: "حریم خصوصی — متن",
      type: "html",
      default:
        "اطلاعات شخصی شما (نام، شماره تماس و نشانی) تنها برای پردازش سفارش، ارسال کالا و پاسخ به درخواست مشاوره استفاده می‌شود و در اختیار شخص ثالث قرار نمی‌گیرد.",
    },
    { key: "legal.terms.eyebrow", label: "شرایط — برچسب", default: "قواعد خرید" },
    { key: "legal.terms.title", label: "شرایط — عنوان", default: "شرایط استفاده" },
    {
      key: "legal.terms.body",
      label: "شرایط — متن",
      type: "html",
      default:
        "قیمت محصولات نمایشگاهی بر اساس متریال، ابعاد و تیراژ سفارش تعیین می‌شود. سفارش‌های فروشگاه آنلاین پس از تأیید موجودی و پرداخت، برای ارسال آماده می‌شوند.",
    },
  ],
};
const AUTH: ContentGroup = {
  id: "auth",
  title: "صفحه ورود و ثبت‌نام",
  items: [
    { key: "auth.login.title", label: "ورود — عنوان", default: "ورود به حساب کاربری" },
    {
      key: "auth.login.description",
      label: "ورود — توضیح",
      type: "textarea",
      default: "با ایمیل یا شماره همراه خود وارد شوید.",
    },
    { key: "auth.login.submit", label: "ورود — دکمه", default: "ورود" },
    { key: "auth.login.toRegister", label: "ورود — لینک ثبت‌نام", default: "حساب کاربری ندارید؟ ثبت‌نام کنید" },
    { key: "auth.register.title", label: "ثبت‌نام — عنوان", default: "ساخت حساب کاربری" },
    {
      key: "auth.register.description",
      label: "ثبت‌نام — توضیح",
      type: "textarea",
      default: "برای پیگیری سفارش‌ها و خرید سریع‌تر، حساب کاربری بسازید.",
    },
    { key: "auth.register.submit", label: "ثبت‌نام — دکمه", default: "ثبت‌نام" },
    { key: "auth.register.toLogin", label: "ثبت‌نام — لینک ورود", default: "حساب دارید؟ وارد شوید" },
    {
      key: "auth.aside.title",
      label: "ستون کنار فرم — عنوان",
      default: "حساب کاربری چیدمان",
    },
    {
      key: "auth.aside.desc",
      label: "ستون کنار فرم — توضیح",
      type: "textarea",
      default:
        "با ساخت حساب کاربری می‌توانید سفارش‌های فروشگاه آنلاین را پیگیری کنید، نشانی‌های خود را ذخیره کنید و از پیشنهادهای ویژه مطلع شوید.",
    },
    {
      key: "auth.aside.secureNote",
      label: "ستون کنار فرم — یادداشت امنیت رمز",
      default: "رمز عبور شما به صورت رمزنگاری شده ذخیره می‌شود",
    },
    { key: "auth.aside.supportLabel", label: "ستون کنار فرم — برچسب پشتیبانی", default: "پشتیبانی تلفنی:" },
    {
      key: "auth.aside.noAccountNote",
      label: "ستون کنار فرم — یادداشت محصولات سفارشی",
      type: "textarea",
      default:
        "برای محصولات سفارشی (پارتیشن، میز کنفرانس و…) نیازی به عضویت نیست؛ کاتالوگ محصولات را ببینید و تماس بگیرید.",
    },
    { key: "auth.aside.catalogLink", label: "ستون کنار فرم — متن لینک کاتالوگ", default: "کاتالوگ محصولات" },
    { key: "auth.login.identifierLabel", label: "ورود — برچسب ایمیل/همراه", default: "ایمیل یا شماره همراه" },
    {
      key: "auth.login.identifierPlaceholder",
      label: "ورود — راهنمای ایمیل/همراه",
      default: "name@example.com یا ۰۹۱۲۰۰۰۰۰۰۰",
    },
    { key: "auth.passwordLabel", label: "برچسب رمز عبور", default: "رمز عبور" },
    { key: "auth.login.passwordPlaceholder", label: "ورود — راهنمای رمز", default: "رمز عبور خود را وارد کنید" },
    { key: "auth.showPasswordAria", label: "توضیح دکمه نمایش رمز", default: "نمایش رمز" },
    { key: "auth.hidePasswordAria", label: "توضیح دکمه پنهان کردن رمز", default: "پنهان کردن رمز" },
    { key: "auth.login.submitFull", label: "ورود — دکمه کامل", default: "ورود به حساب کاربری" },
    { key: "auth.login.error", label: "ورود — خطای عمومی", default: "ورود انجام نشد" },
    { key: "auth.networkError", label: "خطای ارتباط با سرور", default: "ارتباط با سرور برقرار نشد" },
    { key: "auth.welcomeToastPrefix", label: "ورود — پیش‌واژه خوش‌آمد", default: "خوش آمدید" },
    { key: "auth.firstNameLabel", label: "ثبت‌نام — برچسب نام", default: "نام" },
    { key: "auth.firstNamePlaceholder", label: "ثبت‌نام — راهنمای نام", default: "مثلاً علی" },
    { key: "auth.lastNameLabel", label: "ثبت‌نام — برچسب نام خانوادگی", default: "نام خانوادگی" },
    { key: "auth.lastNamePlaceholder", label: "ثبت‌نام — راهنمای نام خانوادگی", default: "مثلاً محمدی" },
    { key: "auth.emailLabel", label: "ثبت‌نام — برچسب ایمیل", default: "ایمیل" },
    { key: "auth.emailPlaceholder", label: "ثبت‌نام — راهنمای ایمیل", default: "name@example.com" },
    { key: "auth.phoneLabel", label: "ثبت‌نام — برچسب همراه", default: "شماره همراه" },
    { key: "auth.phonePlaceholder", label: "ثبت‌نام — راهنمای همراه", default: "۰۹۱۲۰۰۰۰۰۰۰" },
    {
      key: "auth.identifierHint",
      label: "ثبت‌نام — توضیح الزامی بودن ایمیل/همراه",
      type: "textarea",
      default:
        "وارد کردن ایمیل یا شماره همراه (حداقل یکی) الزامی است؛ همان مقدار نام کاربری ورود شما خواهد بود.",
    },
    {
      key: "auth.register.passwordPlaceholder",
      label: "ثبت‌نام — راهنمای رمز",
      default: "حداقل ۸ کاراکتر",
    },
    { key: "auth.confirmPasswordLabel", label: "ثبت‌نام — برچسب تکرار رمز", default: "تکرار رمز عبور" },
    {
      key: "auth.confirmPasswordPlaceholder",
      label: "ثبت‌نام — راهنمای تکرار رمز",
      default: "رمز عبور را دوباره وارد کنید",
    },
    {
      key: "auth.passwordRule",
      label: "ثبت‌نام — قاعده رمز عبور",
      default: "رمز عبور باید حداقل ۸ کاراکتر و شامل حرف انگلیسی و عدد باشد.",
    },
    { key: "auth.register.submitFull", label: "ثبت‌نام — دکمه کامل", default: "ساخت حساب کاربری" },
    { key: "auth.register.error", label: "ثبت‌نام — خطای عمومی", default: "ثبت‌نام انجام نشد" },
    {
      key: "auth.register.toastSuccess",
      label: "ثبت‌نام — پیام موفقیت",
      default: "حساب کاربری شما ساخته شد",
    },
  ],
};

/* ========================================================================= */
/* کارت محصول                                                                */
/* ========================================================================= */

const CARD: ContentGroup = {
  id: "card",
  title: "کارت محصول و شبکه محصولات",
  description: "برچسب‌هایی که روی همه کارت‌های محصول در کل سایت تکرار می‌شوند.",
  items: [
    { key: "card.featured", label: "نشان محصول ویژه", default: "ویژه" },
    { key: "card.soldOut", label: "نشان ناموجود", default: "ناموجود" },
    { key: "card.priceUnit", label: "واحد پول", default: "تومان" },
    { key: "card.inquire", label: "متن بالای «تماس بگیرید»", default: "جهت استعلام قیمت" },
    { key: "card.callForPrice", label: "متن جای قیمت", default: "تماس بگیرید" },
    { key: "card.lowStockPrefix", label: "موجودی کم — پیش از عدد", default: "تنها" },
    { key: "card.lowStockSuffix", label: "موجودی کم — پس از عدد", default: "عدد در انبار باقی مانده است" },
    { key: "card.emptyTitle", label: "پیام خالی — عنوان", default: "محصولی در این بخش ثبت نشده است" },
    {
      key: "card.emptyDesc",
      label: "پیام خالی — توضیح",
      type: "textarea",
      default:
        "به‌زودی محصولات این دسته‌بندی بارگذاری می‌شود. برای دریافت مشاوره و کاتالوگ اختصاصی با ما تماس بگیرید.",
    },
  ],
};

/* ========================================================================= */
/* خروجی نهایی                                                               */
/* ========================================================================= */

const GROUPS_A: ContentGroup[] = [
  BRAND,
  CONTACT,
  SOCIAL,
  HEADER,
  MEGAMENU,
  DRAWER,
  MENU_ITEMS,
  SEARCH,
  FLOATING,
  CARD,
  HOME_HERO,
  HOME_CATEGORIES,
  HOME_CATALOG,
  HOME_PROCESS,
  HOME_SHOP,
  HOME_PROJECTS,
  HOME_TESTIMONIALS,
  HOME_BLOG,
  HOME_CTA,
];
const GROUPS_B: ContentGroup[] = [
  PAGE_PRODUCTS,
  PAGE_SHOP,
  PAGE_PROJECTS,
  PAGE_BLOG,
  PAGE_VIDEOS,
  PAGE_CATALOG,
  PAGE_SERVICES,
  PAGE_CONTACT,
  PAGE_ORDER,
  PAGE_ERRORS,
  STATS,
  FOOTER,
  LEGAL,
  AUTH,
];
/** همه گروه‌های متنی سایت — ترتیب نمایش در پنل مدیریت */
export const CONTENT_GROUPS: ContentGroup[] = [...GROUPS_A, ...GROUPS_B];
/** همه ورودی‌ها به صورت یک آرایه صاف */
export const CONTENT_ENTRIES: ContentEntry[] = CONTENT_GROUPS.flatMap((g) => g.items);
/** نگاشت کلید → ورودی */
export const CONTENT_INDEX: Record<string, ContentEntry> = Object.fromEntries(
  CONTENT_ENTRIES.map((e) => [e.key, e])
);
/** نگاشت کلید → مقدار پیش‌فرض */
export const CONTENT_DEFAULTS: Record<string, string> = Object.fromEntries(
  CONTENT_ENTRIES.map((e) => [e.key, e.default])
);
/** نگاشت کلید → شناسه گروه (برای ستون group در پایگاه داده) */
export const CONTENT_GROUP_OF: Record<string, string> = Object.fromEntries(
  CONTENT_GROUPS.flatMap((g) => g.items.map((e) => [e.key, g.id]))
);
export type ContentKey = string;
