/**
 * داده اولیه سایت مبلمان اداری چیدمان
 * اجرا: npm run db:seed  (پس از تنظیم DATABASE_URL و prisma migrate/db push)
 * تمام عملیات idempotent است و اجرای مکرر مشکلی ایجاد نمی‌کند.
 */
import { PrismaClient, type Prisma } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { PRODUCT_TAXONOMY, SHOP_TAXONOMY, type TaxonomyNode } from "../src/lib/taxonomy";
import { DEFAULT_SERVICES } from "../src/lib/defaults";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const IMG = {
  partition:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
  desk: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
  cabinet:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
  chair:
    "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=1400&q=80",
  meeting:
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
  office:
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=80",
  lobby:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
};

/** ساخت درخت دسته‌بندی از منبع رسمی */
async function seedTaxonomy(tree: TaxonomyNode[], section: "CATALOG" | "SHOP") {
  let order = 0;
  for (const parent of tree) {
    const created = await prisma.category.upsert({
      where: { slug: parent.slug },
      update: {
        name: parent.name,
        description: parent.description ?? null,
        image: parent.image ?? null,
        section,
        order: order++,
      },
      create: {
        name: parent.name,
        slug: parent.slug,
        description: parent.description ?? null,
        image: parent.image ?? null,
        section,
        order: order++,
      },
    });

    let childOrder = 0;
    for (const child of parent.children) {
      await prisma.category.upsert({
        where: { slug: child.slug },
        update: {
          name: child.name,
          parentId: created.id,
          section,
          image: child.image ?? null,
          order: childOrder++,
        },
        create: {
          name: child.name,
          slug: child.slug,
          parentId: created.id,
          section,
          image: child.image ?? null,
          order: childOrder++,
        },
      });
    }
  }
}

type SeedProduct = {
  name: string;
  slug: string;
  categorySlug: string;
  type: "CATALOG" | "SHOP";
  shortDesc: string;
  description: string;
  price?: number;
  oldPrice?: number;
  stock?: number;
  image: string;
  material?: string;
  dimensions?: string;
  warranty?: string;
  colors?: string[];
  tags?: string[];
  featured?: boolean;
  specs: { key: string; value: string }[];
};

/** درج محصول همراه با تصاویر و مشخصات فنی */
async function seedProduct(p: SeedProduct, order: number) {
  const category = await prisma.category.findUnique({
    where: { slug: p.categorySlug },
    select: { id: true },
  });

  const isCatalog = p.type === "CATALOG";
  const base: Prisma.ProductUncheckedCreateInput = {
    name: p.name,
    slug: p.slug,
    type: p.type,
    shortDesc: p.shortDesc,
    description: p.description,
    price: isCatalog ? null : (p.price ?? null),
    oldPrice: isCatalog ? null : (p.oldPrice ?? null),
    stock: isCatalog ? 0 : (p.stock ?? 10),
    // قاعده اصلی پروژه: محصولات کاتالوگ همیشه «تماس بگیرید» هستند
    callForPrice: isCatalog || !p.price,
    material: p.material ?? null,
    dimensions: p.dimensions ?? null,
    warranty: p.warranty ?? "۱۸ ماه گارانتی رسمی چیدمان",
    colors: p.colors ?? [],
    tags: p.tags ?? [],
    featured: p.featured ?? false,
    published: true,
    order,
    categoryId: category?.id ?? null,
  };

  const existing = await prisma.product.findUnique({ where: { slug: p.slug }, select: { id: true } });

  if (existing) {
    await prisma.productImage.deleteMany({ where: { productId: existing.id } });
    await prisma.productSpec.deleteMany({ where: { productId: existing.id } });
    await prisma.product.update({
      where: { id: existing.id },
      data: {
        ...base,
        images: { create: [{ url: p.image, alt: p.name, order: 0 }] },
        specs: { create: p.specs.map((s, i) => ({ ...s, order: i })) },
      },
    });
    return;
  }

  await prisma.product.create({
    data: {
      ...base,
      images: { create: [{ url: p.image, alt: p.name, order: 0 }] },
      specs: { create: p.specs.map((s, i) => ({ ...s, order: i })) },
    },
  });
}

const CATALOG_PRODUCTS: SeedProduct[] = [
  {
    name: "پارتیشن شیشه‌ای فریم‌لس لوکس چیدمان",
    slug: "frameless-glass-partition-luxe",
    categorySlug: "frameless-glass-partition",
    type: "CATALOG",
    shortDesc:
      "پارتیشن تمام شیشه بدون فریم با اتصالات مخفی؛ حداکثر نورگیری و نمایی مینیمال برای دفاتر مدرن.",
    description:
      "<p>پارتیشن فریم‌لس چیدمان با شیشه سکوریت ۱۰ میل و اتصالات فولادی مخفی اجرا می‌شود. این سیستم بدون پروفیل عمودی، دیدی یکدست و شفاف ایجاد می‌کند و برای اتاق مدیریت، سالن جلسات و راهروهای شرکتی مناسب است.</p><p>امکان اجرای درب لولایی شیشه‌ای، نوار مات سندبلاست و چاپ لوگوی سازمان روی شیشه وجود دارد.</p>",
    image: IMG.partition,
    material: "شیشه سکوریت ۱۰ میل + اتصالات فولادی",
    dimensions: "ارتفاع تا ۳۲۰ سانتی‌متر — عرض بر اساس پلان",
    colors: ["شیشه شفاف", "شیشه دودی", "سندبلاست"],
    tags: ["پارتیشن شیشه ای", "فریم لس", "دفتر مدرن"],
    featured: true,
    specs: [
      { key: "جنس شیشه", value: "سکوریت شفاف ۱۰ میل" },
      { key: "نوع اتصال", value: "فریم‌لس با پروفیل مخفی کف و سقف" },
      { key: "عایق صوتی", value: "کاهش تا ۲۸ دسی‌بل" },
      { key: "درب", value: "لولایی شیشه‌ای با یراق آلمانی" },
      { key: "زمان اجرا", value: "۳ تا ۷ روز کاری بسته به متراژ" },
    ],
  },
  {
    name: "پارتیشن دوجداره آلومینیوم و شیشه",
    slug: "aluminum-glass-double-partition-pro",
    categorySlug: "aluminum-glass-double-partition",
    type: "CATALOG",
    shortDesc:
      "پارتیشن دوجداره با پروفیل آلومینیوم آنودایز و پرده کرکره داخلی؛ بالاترین سطح عایق صوتی.",
    description:
      "<p>در این سیستم دو جدار شیشه با فاصله هوایی و پرده کرکره کنترل‌شده داخل جدار اجرا می‌شود. نتیجه، عایق صوتی بالا همراه با کنترل کامل حریم خصوصی اتاق است.</p>",
    image: IMG.office,
    material: "پروفیل آلومینیوم آنودایز + شیشه ۶ میل دوجداره",
    dimensions: "ماژول‌های ۹۰ و ۱۲۰ سانتی‌متر",
    colors: ["آلومینیوم نقره‌ای", "آنودایز مشکی", "سفید مات"],
    tags: ["پارتیشن دوجداره", "کرکره داخلی", "عایق صدا"],
    featured: true,
    specs: [
      { key: "ساختار", value: "دوجداره با فاصله هوایی ۵۰ میلی‌متر" },
      { key: "پرده", value: "کرکره آلومینیومی داخل جدار با کلید کنترل" },
      { key: "عایق صوتی", value: "کاهش تا ۴۲ دسی‌بل" },
      { key: "پروفیل", value: "آلومینیوم آنودایز ضدخش" },
    ],
  },
  {
    name: "میز مدیریت مدرن مدل ونیز",
    slug: "manager-desk-venice",
    categorySlug: "manager-desk",
    type: "CATALOG",
    shortDesc:
      "میز مدیریت با صفحه ام‌دی‌اف ضدخش ۲۵ میل، پنل جلو چرم‌دوزی و کشوی ریل آرام‌بند.",
    description:
      "<p>میز مدیریت ونیز با ترکیب ام‌دی‌اف های‌گلاس و روکش چرم طبی طراحی شده است. مسیر کابل‌کشی مخفی، جانبی کشودار و کنسول کنفرانس دو نفره از ویژگی‌های این مدل است.</p>",
    image: IMG.desk,
    material: "ام‌دی‌اف ضدخش ۲۵ میل + روکش چرم",
    dimensions: "۲۲۰ × ۹۰ × ۷۵ سانتی‌متر",
    colors: ["گردویی", "طوسی مات", "قهوه‌ای تیره"],
    tags: ["میز مدیریت", "میز اداری لوکس"],
    featured: true,
    specs: [
      { key: "جنس بدنه", value: "ام‌دی‌اف ۲۵ میل ضدخش با نوار PVC" },
      { key: "ابعاد", value: "۲۲۰ × ۹۰ سانتی‌متر (قابل سفارشی‌سازی)" },
      { key: "کشو", value: "سه کشو با ریل آرام‌بند و قفل مرکزی" },
      { key: "کابل‌کشی", value: "داکت مخفی زیر صفحه + پریز رومیزی" },
      { key: "گارانتی", value: "۱۸ ماه بدنه و یراق" },
    ],
  },
  {
    name: "میز کنفرانس هشت نفره مدل آرتا",
    slug: "conference-table-arta",
    categorySlug: "conference-table",
    type: "CATALOG",
    shortDesc: "میز کنفرانس بیضی هشت نفره با پایه فلزی رنگ کوره‌ای و پریز رومیزی مدفون.",
    description:
      "<p>میز کنفرانس آرتا برای جلسات هشت نفره طراحی شده و امکان افزودن ماژول‌های الحاقی برای ۱۲ و ۱۶ نفر را دارد. باکس مالتی‌مدیا وسط میز شامل پریز برق، شبکه و HDMI است.</p>",
    image: IMG.meeting,
    material: "صفحه ام‌دی‌اف ۳۰ میل + پایه فلزی رنگ الکترواستاتیک",
    dimensions: "۳۰۰ × ۱۲۰ × ۷۵ سانتی‌متر",
    colors: ["گردویی روشن", "مشکی مات"],
    tags: ["میز کنفرانس", "سالن جلسات"],
    specs: [
      { key: "ظرفیت", value: "۸ نفر (قابل توسعه تا ۱۶ نفر)" },
      { key: "صفحه", value: "ام‌دی‌اف ۳۰ میل با لبه پست‌فرمینگ" },
      { key: "مالتی‌مدیا", value: "باکس پاپ‌آپ برق، شبکه و HDMI" },
      { key: "پایه", value: "فلزی با رنگ کوره‌ای ضدخش" },
    ],
  },
  {
    name: "کانتر پذیرش منحنی مدل رسپشن پلاس",
    slug: "counter-desk-reception-plus",
    categorySlug: "counter-desk",
    type: "CATALOG",
    shortDesc: "کانتر پذیرش منحنی با نورپردازی LED مخفی و صفحه کورین مقاوم.",
    description:
      "<p>کانتر رسپشن پلاس با فرم منحنی و نورپردازی خطی LED، نخستین برخورد مشتری با برند شما را حرفه‌ای می‌کند. صفحه کورین ضدلک و بدنه ام‌دی‌اف های‌گلاس دارد.</p>",
    image: IMG.lobby,
    material: "ام‌دی‌اف های‌گلاس + صفحه کورین",
    dimensions: "۲۴۰ × ۸۰ × ۱۱۰ سانتی‌متر",
    colors: ["سفید های‌گلاس", "طوسی + چوب"],
    tags: ["کانتر", "پذیرش", "لابی"],
    specs: [
      { key: "فرم", value: "منحنی با شعاع سفارشی" },
      { key: "نورپردازی", value: "نوار LED مخفی با درایور جداگانه" },
      { key: "صفحه کار", value: "کورین ضدلک و ضدباکتری" },
      { key: "بخش‌ها", value: "میز کار داخلی + کشو + جای CPU" },
    ],
  },
  {
    name: "فایل چهار کشو ریل تلسکوپی",
    slug: "filing-4drawer-telescopic",
    categorySlug: "filing",
    type: "CATALOG",
    shortDesc: "فایل بایگانی چهار کشو با ریل تلسکوپی، قفل مرکزی و بدنه فلزی رنگ کوره‌ای.",
    description:
      "<p>فایل چهار کشو چیدمان با ورق فولادی ۰.۷ میل و رنگ پودری الکترواستاتیک تولید می‌شود. هر کشو تا ۴۰ کیلوگرم بار را تحمل می‌کند و مجهز به سیستم ضدواژگونی است.</p>",
    image: IMG.cabinet,
    material: "ورق فولادی ۰.۷ میل با رنگ پودری",
    dimensions: "۴۶ × ۶۲ × ۱۳۲ سانتی‌متر",
    colors: ["طوسی", "سفید", "مشکی"],
    tags: ["فایلینگ", "بایگانی اسناد"],
    specs: [
      { key: "تعداد کشو", value: "۴ کشو فول‌اکستنشن" },
      { key: "ریل", value: "تلسکوپی سه‌تیکه با ظرفیت ۴۰ کیلوگرم" },
      { key: "قفل", value: "مرکزی برای تمام کشوها" },
      { key: "ایمنی", value: "سیستم ضدواژگونی همزمان" },
    ],
  },
  {
    name: "صندلی مدیریتی ارگونومیک مدل تیتان",
    slug: "manager-chair-titan",
    categorySlug: "manager-chair",
    type: "CATALOG",
    shortDesc: "صندلی مدیریتی با مکانیزم سینکرون، پشتی توری و ساپورت کمری قابل تنظیم.",
    description:
      "<p>صندلی تیتان با مکانیزم سینکرون چهار حالته، جک کلاس ۴ و پایه آلومینیوم پولیش عرضه می‌شود. پشتی توری مش با کشش کنترل‌شده تهویه مناسبی برای استفاده طولانی ایجاد می‌کند.</p>",
    image: IMG.chair,
    material: "توری مش + فوم سرد + پایه آلومینیوم",
    dimensions: "ارتفاع ۱۱۸ تا ۱۲۸ سانتی‌متر",
    colors: ["مشکی", "طوسی", "سرمه‌ای"],
    tags: ["صندلی مدیریتی", "ارگونومیک"],
    featured: true,
    specs: [
      { key: "مکانیزم", value: "سینکرون چهار حالته با قفل" },
      { key: "جک", value: "کلاس ۴ ایتالیایی" },
      { key: "پشتی", value: "توری مش با ساپورت کمری قابل تنظیم" },
      { key: "دسته", value: "چهار جهته قابل تنظیم" },
      { key: "ظرفیت وزن", value: "تا ۱۳۰ کیلوگرم" },
    ],
  },
  {
    name: "مبل انتظار سه نفره مدل لینو",
    slug: "waiting-sofa-lino",
    categorySlug: "waiting-sofa",
    type: "CATALOG",
    shortDesc: "مبل انتظار سه نفره با روکش چرم ضدخش و پایه استیل براش.",
    description:
      "<p>مبل انتظار لینو با فوم سرد دانسیته ۳۵ و روکش چرم ایتالیایی ضدخش تولید می‌شود؛ گزینه‌ای مقاوم برای لابی و سالن انتظار با ترافیک بالا.</p>",
    image: IMG.lobby,
    material: "چرم ضدخش + فوم سرد + پایه استیل",
    dimensions: "۱۸۰ × ۷۵ × ۸۰ سانتی‌متر",
    colors: ["مشکی", "کرم", "قهوه‌ای"],
    tags: ["مبل انتظار", "لابی اداری"],
    specs: [
      { key: "ظرفیت", value: "۳ نفر" },
      { key: "روکش", value: "چرم ضدخش قابل شست‌وشو" },
      { key: "فوم", value: "سرد دانسیته ۳۵ کیلوگرم" },
      { key: "پایه", value: "استیل براش ضدزنگ" },
    ],
  },
];

const SHOP_PRODUCTS: SeedProduct[] = [
  {
    name: "صندلی کارمندی چیدمان مدل C۲۰۰",
    slug: "shop-staff-chair-c200",
    categorySlug: "shop-staff-chair",
    type: "SHOP",
    shortDesc: "صندلی کارمندی چرخ‌دار با پشتی توری، جک کلاس ۳ و ارسال فوری.",
    description:
      "<p>صندلی C۲۰۰ گزینه‌ای اقتصادی و بادوام برای فضاهای کارمندی است؛ آماده ارسال از انبار تهران.</p>",
    price: 4_850_000,
    oldPrice: 5_400_000,
    stock: 24,
    image: IMG.chair,
    material: "توری مش + فوم سرد",
    dimensions: "ارتفاع ۹۵ تا ۱۰۵ سانتی‌متر",
    colors: ["مشکی", "طوسی"],
    tags: ["ارسال فوری", "صندلی کارمندی"],
    featured: true,
    specs: [
      { key: "مکانیزم", value: "پنوماتیک با جک کلاس ۳" },
      { key: "پایه", value: "نایلون تقویت‌شده با چرخ ترمزدار" },
      { key: "ارسال", value: "۲ تا ۴ روز کاری" },
    ],
  },
  {
    name: "صندلی مدیریتی چیدمان مدل M۵۰۰",
    slug: "shop-manager-chair-m500",
    categorySlug: "shop-manager-chair",
    type: "SHOP",
    shortDesc: "صندلی مدیریتی چرم مصنوعی با پشت‌سری، مکانیزم راک و پایه فلزی کروم.",
    description:
      "<p>مدل M۵۰۰ با پشتی بلند، پشت‌سری و دسته‌های ثابت روکش‌دار، انتخابی مناسب برای اتاق مدیریت با بودجه متعادل است.</p>",
    price: 9_700_000,
    stock: 12,
    image: IMG.chair,
    material: "چرم مصنوعی + فوم سرد + پایه کروم",
    dimensions: "ارتفاع ۱۱۵ تا ۱۲۵ سانتی‌متر",
    colors: ["مشکی", "قهوه‌ای"],
    tags: ["صندلی مدیریتی", "ارسال سریع"],
    featured: true,
    specs: [
      { key: "مکانیزم", value: "راک قابل قفل در چند حالت" },
      { key: "پشتی", value: "بلند با پشت‌سری ثابت" },
      { key: "ظرفیت وزن", value: "تا ۱۲۰ کیلوگرم" },
    ],
  },
  {
    name: "میز کارمندی چیدمان مدل W۱۲۰",
    slug: "shop-staff-desk-w120",
    categorySlug: "shop-staff-desk",
    type: "SHOP",
    shortDesc: "میز کارمندی ۱۲۰ سانتی با کشو کنار و جای CPU؛ ارسال به سراسر کشور.",
    description:
      "<p>میز W۱۲۰ با ام‌دی‌اف ۱۶ میل ضدخش، نوار PVC و ساپورت فلزی زیر صفحه ساخته شده و به‌صورت بسته‌بندی تخت ارسال می‌شود.</p>",
    price: 6_300_000,
    oldPrice: 6_900_000,
    stock: 18,
    image: IMG.desk,
    material: "ام‌دی‌اف ۱۶ میل ضدخش",
    dimensions: "۱۲۰ × ۶۰ × ۷۵ سانتی‌متر",
    colors: ["گردویی", "طوسی", "سفید"],
    tags: ["میز کارمندی", "ارسال سراسر کشور"],
    specs: [
      { key: "ابعاد", value: "۱۲۰ × ۶۰ سانتی‌متر" },
      { key: "کشو", value: "دو کشو کنار با ریل ساچمه‌ای" },
      { key: "نصب", value: "بسته‌بندی تخت همراه دفترچه نصب" },
    ],
  },
  {
    name: "میز کامپیوتر جمع‌وجور مدل CP۹۰",
    slug: "shop-computer-desk-cp90",
    categorySlug: "shop-computer-desk",
    type: "SHOP",
    shortDesc: "میز کامپیوتر ۹۰ سانتی مناسب دفاتر کوچک و دورکاری.",
    description:
      "<p>میز CP۹۰ با اشغال فضای کم، شلف بالای صفحه و محل قرارگیری کیس، برای اتاق کار خانگی و استارتاپ‌ها طراحی شده است.</p>",
    price: 3_950_000,
    stock: 30,
    image: IMG.desk,
    material: "ام‌دی‌اف ۱۶ میل",
    dimensions: "۹۰ × ۵۰ × ۷۵ سانتی‌متر",
    colors: ["سفید", "گردویی"],
    tags: ["دورکاری", "میز کوچک"],
    specs: [
      { key: "ابعاد", value: "۹۰ × ۵۰ سانتی‌متر" },
      { key: "شلف", value: "یک طبقه بالای صفحه" },
      { key: "ارسال", value: "۳ روز کاری" },
    ],
  },
  {
    name: "فایل سه کشو فلزی چیدمان",
    slug: "shop-file-3drawer-metal",
    categorySlug: "shop-file-3drawer",
    type: "SHOP",
    shortDesc: "فایل سه کشو فلزی با قفل مرکزی، آماده ارسال از انبار.",
    description:
      "<p>فایل سه کشو فلزی با ورق ۰.۶ میل و رنگ پودری؛ ابعاد استاندارد برای پوشه‌های A۴ آویز.</p>",
    price: 7_450_000,
    stock: 9,
    image: IMG.cabinet,
    material: "ورق فولادی ۰.۶ میل",
    dimensions: "۴۶ × ۶۲ × ۱۰۲ سانتی‌متر",
    colors: ["طوسی", "سفید"],
    tags: ["فایل فلزی", "بایگانی"],
    specs: [
      { key: "تعداد کشو", value: "۳ کشو" },
      { key: "قفل", value: "مرکزی سوئیچی" },
      { key: "سازگاری", value: "پوشه آویز A۴" },
    ],
  },
  {
    name: "کمد جمع‌وجور دو درب مدل S۸۰",
    slug: "shop-compact-cabinet-s80",
    categorySlug: "shop-compact-cabinet",
    type: "SHOP",
    shortDesc: "کمد دو درب ۸۰ سانتی با دو طبقه داخلی؛ مناسب فضاهای کوچک اداری.",
    description:
      "<p>کمد S۸۰ با بدنه ام‌دی‌اف ۱۶ میل و لولا آرام‌بند، برای نگهداری زونکن و لوازم اداری در فضای محدود ساخته شده است.</p>",
    price: 8_200_000,
    stock: 7,
    image: IMG.cabinet,
    material: "ام‌دی‌اف ۱۶ میل ضدخش",
    dimensions: "۸۰ × ۴۰ × ۱۱۰ سانتی‌متر",
    colors: ["گردویی", "سفید"],
    tags: ["کمد اداری", "فضای کوچک"],
    specs: [
      { key: "درب", value: "دو درب با لولا آرام‌بند" },
      { key: "طبقه", value: "دو طبقه قابل جابجایی" },
      { key: "قفل", value: "دارد" },
    ],
  },
];

const PROJECTS = [
  {
    title: "بازطراحی کامل دفتر مرکزی هلدینگ آرین",
    slug: "arian-holding-headquarters",
    client: "هلدینگ سرمایه‌گذاری آرین",
    location: "تهران، سعادت‌آباد",
    area: "۱۲۰۰ متر مربع",
    year: "۱۴۰۳",
    excerpt:
      "اجرای کلید در دست چهار طبقه اداری شامل پارتیشن دوجداره، میزهای مدیریت و سالن کنفرانس ۲۴ نفره.",
    content:
      "<p>در این پروژه چهار طبقه اداری با مجموع ۱۲۰۰ متر مربع بازطراحی شد. تمرکز طراحی بر نورگیری طبیعی، کاهش آلودگی صوتی و ایجاد فضاهای همکاری بود.</p><h3>مراحل اجرا</h3><ul><li>اندازه‌برداری و طراحی سه‌بعدی در دو هفته</li><li>اجرای ۳۸۰ متر مربع پارتیشن دوجداره با کرکره داخلی</li><li>تولید ۹۲ ایستگاه کاری و ۱۴ میز مدیریت</li><li>راه‌اندازی سالن کنفرانس ۲۴ نفره با میز ماژولار</li></ul>",
    cover: IMG.office,
    gallery: [IMG.office, IMG.meeting, IMG.desk],
    services: ["طراحی سه‌بعدی", "پارتیشن دوجداره", "میز مدیریت", "سالن کنفرانس"],
    featured: true,
  },
  {
    title: "مرکز نوآوری شرکت دانش‌بنیان پارس‌تک",
    slug: "parstech-innovation-center",
    client: "پارس‌تک",
    location: "تهران، پارک علم و فناوری",
    area: "۶۵۰ متر مربع",
    year: "۱۴۰۲",
    excerpt:
      "فضای کار اشتراکی با پارتیشن شیشه‌ای فریم‌لس، میزهای کارگروهی و اتاق‌های تمرکز آکوستیک.",
    content:
      "<p>مرکز نوآوری پارس‌تک با رویکرد فضای کار انعطاف‌پذیر اجرا شد؛ ۶۰ ایستگاه کاری اشتراکی، شش اتاق تمرکز آکوستیک و لابی پذیرش با کانتر منحنی.</p>",
    cover: IMG.meeting,
    gallery: [IMG.meeting, IMG.partition, IMG.lobby],
    services: ["پارتیشن فریم‌لس", "میز کارگروهی", "اتاق آکوستیک"],
    featured: true,
  },
  {
    title: "شعبه مرکزی بیمه امید",
    slug: "omid-insurance-branch",
    client: "بیمه امید",
    location: "کرج، مهرشهر",
    area: "۴۲۰ متر مربع",
    year: "۱۴۰۲",
    excerpt: "کانتر پذیرش، بایگانی متمرکز و سالن انتظار مشتریان با مبلمان چرمی.",
    content:
      "<p>در این پروژه بخش بایگانی متمرکز با ۴۸ فایل چهار کشو، کانتر پذیرش سه ایستگاهی و سالن انتظار ۲۴ نفره اجرا شد.</p>",
    cover: IMG.lobby,
    gallery: [IMG.lobby, IMG.cabinet],
    services: ["کانتر پذیرش", "بایگانی متمرکز", "مبل انتظار"],
  },
];

const POSTS = [
  {
    title: "راهنمای کامل انتخاب پارتیشن اداری در سال ۱۴۰۴",
    slug: "office-partition-guide-1404",
    category: "پارتیشن اداری",
    readTime: 8,
    excerpt:
      "تفاوت پارتیشن شیشه‌ای فریم‌لس، دوجداره آلومینیوم و ام‌دی‌اف از نظر عایق صوتی، قیمت و کاربرد.",
    content:
      "<p>انتخاب پارتیشن مناسب به سه معیار اصلی بستگی دارد: میزان حریم خصوصی مورد نیاز، عایق صوتی و بودجه پروژه.</p><h3>پارتیشن شیشه‌ای فریم‌لس</h3><p>بیشترین نورگیری و مینیمال‌ترین نما را دارد؛ برای اتاق مدیریت و سالن جلسات مناسب است.</p><h3>پارتیشن دوجداره</h3><p>با پرده کرکره داخلی، کنترل کامل حریم خصوصی و کاهش صدا تا ۴۲ دسی‌بل را فراهم می‌کند.</p><h3>پارتیشن ام‌دی‌اف و شیشه</h3><p>اقتصادی‌ترین گزینه برای تفکیک فضاهای کارمندی با امکان انتخاب رنگ بدنه.</p>",
    cover: IMG.partition,
    tags: ["پارتیشن اداری", "دکوراسیون اداری", "راهنمای خرید"],
    featured: true,
  },
  {
    title: "چگونه یک صندلی اداری ارگونومیک انتخاب کنیم؟",
    slug: "ergonomic-office-chair-guide",
    category: "صندلی اداری",
    readTime: 6,
    excerpt:
      "پنج معیار فنی برای انتخاب صندلی سالم: مکانیزم، جک، ساپورت کمری، دسته و جنس پشتی.",
    content:
      "<p>صندلی اداری نامناسب عامل اصلی کمردرد در محیط کار است. برای انتخاب درست به مکانیزم سینکرون، جک کلاس ۳ یا ۴، ساپورت کمری قابل تنظیم، دسته چهارجهته و پشتی مش تهویه‌دار توجه کنید.</p>",
    cover: IMG.chair,
    tags: ["صندلی ارگونومیک", "سلامت در محیط کار"],
    featured: true,
  },
  {
    title: "۷ اصل چیدمان فضای اداری برای افزایش بهره‌وری",
    slug: "office-layout-productivity",
    category: "دکوراسیون اداری",
    readTime: 7,
    excerpt: "از منطقه‌بندی صوتی تا مسیر گردش کار؛ اصولی که بهره‌وری تیم را بالا می‌برد.",
    content:
      "<p>چیدمان اداری موفق بر پایه منطقه‌بندی (Zoning) شکل می‌گیرد: تفکیک فضاهای پرسروصدا از فضاهای تمرکز، مسیر گردش کار کوتاه و دسترسی برابر به نور طبیعی.</p>",
    cover: IMG.desk,
    tags: ["چیدمان اداری", "بهره‌وری"],
  },
];

const VIDEOS = [
  {
    title: "معرفی خط تولید مبلمان اداری چیدمان",
    url: "https://www.aparat.com/v/xnpvA",
    description: "گشتی در کارخانه تولید میز، پارتیشن و کمد اداری چیدمان.",
    thumbnail: IMG.desk,
    duration: "۰۴:۱۲",
    featured: true,
  },
  {
    title: "مراحل نصب پارتیشن شیشه‌ای فریم‌لس",
    url: "https://www.aparat.com/v/hK9Cv",
    description: "اجرای گام‌به‌گام پارتیشن فریم‌لس در یک دفتر ۱۸۰ متری.",
    thumbnail: IMG.partition,
    duration: "۰۶:۳۸",
  },
];

const CONTENTS = [
  {
    key: "home.hero.title",
    label: "عنوان اصلی صفحه اول",
    group: "home",
    type: "text",
    value: "مبلمان اداری چیدمان",
  },
  {
    key: "home.hero.subtitle",
    label: "زیرعنوان صفحه اول",
    group: "home",
    type: "text",
    value: "معماری فضای کار حرفه‌ای",
  },
  {
    key: "home.hero.description",
    label: "توضیح صفحه اول",
    group: "home",
    type: "textarea",
    value:
      "بیش از یک دهه تجربه در طراحی، تولید و اجرای پارتیشن اداری، میز مدیریت، سیستم‌های بایگانی و صندلی‌های ارگونومیک برای سازمان‌های پیشرو ایران. طراحی سه‌بعدی و بازدید از محل، کاملاً رایگان.",
  },
  {
    key: "contact.phone",
    label: "تلفن ثابت",
    group: "contact",
    type: "text",
    value: "۰۲۱۸۸۲۱۲۳۰۳",
  },
  {
    key: "about.summary",
    label: "معرفی کوتاه شرکت",
    group: "about",
    type: "textarea",
    value:
      "مبلمان اداری چیدمان با کارخانه اختصاصی، طراحی و تولید مبلمان اداری سفارشی را از مرحله مشاوره تا نصب نهایی انجام می‌دهد.",
  },
  {
    key: "footer.note",
    label: "متن پایین سایت",
    group: "footer",
    type: "textarea",
    value:
      "قیمت محصولات سفارشی به متریال، ابعاد و حجم سفارش وابسته است؛ برای دریافت پیش‌فاکتور رسمی با کارشناسان ما تماس بگیرید.",
  },
];

const BANNERS = [
  {
    title: "مبلمان اداری چیدمان",
    subtitle: "معماری فضای کار حرفه‌ای",
    text: "طراحی، تولید و اجرای کامل فضای اداری با گارانتی رسمی و بازدید رایگان از محل.",
    image: IMG.office,
    link: "/products",
    ctaLabel: "مشاهده محصولات",
    position: "home-hero",
    order: 0,
  },
  {
    title: "ارسال فوری اقلام فروشگاه آنلاین",
    subtitle: "آماده تحویل از انبار تهران",
    text: "صندلی، میز و فایل آماده ارسال با قیمت مشخص و پرداخت آنلاین.",
    image: IMG.chair,
    link: "/shop",
    ctaLabel: "ورود به فروشگاه",
    position: "home-mid",
    order: 0,
  },
];

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@chidemanco.com";
  const phone = process.env.SEED_ADMIN_PHONE ?? "09121000000";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "Chideman@1404";
  const hashed = await bcrypt.hash(password, 12);

  const admin = await prisma.user.upsert({
    where: { email },
    update: { role: "SUPER_ADMIN", blocked: false },
    create: {
      firstName: "مدیر",
      lastName: "چیدمان",
      email,
      phone,
      password: hashed,
      role: "SUPER_ADMIN",
    },
    select: { id: true, email: true },
  });

  console.log(`👤 مدیر ارشد: ${admin.email} / رمز عبور: ${password}`);
  return admin.id;
}

async function main() {
  console.log("⏳ شروع درج داده اولیه…");

  const adminId = await seedAdmin();

  await seedTaxonomy(PRODUCT_TAXONOMY, "CATALOG");
  await seedTaxonomy(SHOP_TAXONOMY, "SHOP");
  console.log(`🗂  دسته‌بندی‌ها ثبت شد (${PRODUCT_TAXONOMY.length + SHOP_TAXONOMY.length} دسته اصلی)`);

  let order = 0;
  for (const p of [...CATALOG_PRODUCTS, ...SHOP_PRODUCTS]) await seedProduct(p, order++);
  console.log(`📦 محصولات ثبت شد (${CATALOG_PRODUCTS.length} کاتالوگ + ${SHOP_PRODUCTS.length} فروشگاهی)`);

  let serviceOrder = 0;
  for (const s of DEFAULT_SERVICES) {
    const data = {
      title: s.title,
      icon: s.icon,
      excerpt: s.excerpt,
      published: true,
      order: serviceOrder++,
    };
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: data,
      create: { ...data, slug: s.slug },
    });
  }
  console.log(`🛠  خدمات ثبت شد (${DEFAULT_SERVICES.length} مورد)`);

  let projectOrder = 0;
  for (const p of PROJECTS) {
    const { slug, ...rest } = p;
    const data = { ...rest, published: true, order: projectOrder++ };
    await prisma.project.upsert({ where: { slug }, update: data, create: { ...data, slug } });
  }

  let postOrder = 0;
  for (const p of POSTS) {
    const { slug, ...rest } = p;
    const data = { ...rest, published: true, authorId: adminId, order: postOrder++ };
    await prisma.post.upsert({ where: { slug }, update: data, create: { ...data, slug } });
  }
  console.log(`📝 ${PROJECTS.length} پروژه و ${POSTS.length} مقاله ثبت شد`);

  // ویدیوها (بدون کلید یکتا — بر اساس عنوان بازنویسی می‌شوند)
  let videoOrder = 0;
  for (const v of VIDEOS) {
    const data = { ...v, published: true, order: videoOrder++ };
    const found = await prisma.video.findFirst({ where: { title: v.title }, select: { id: true } });
    if (found) await prisma.video.update({ where: { id: found.id }, data });
    else await prisma.video.create({ data });
  }

  const catalogData = {
    title: "کاتالوگ جامع مبلمان اداری چیدمان",
    description:
      "کاتالوگ کامل محصولات شامل پارتیشن، میز اداری، کمد و فایلینگ و صندلی‌های اداری همراه با مشخصات فنی.",
    cover: IMG.desk,
    fileUrl: "/catalogs/chideman-catalog.pdf",
    fileSize: "۱۲ مگابایت",
    pages: 84,
    year: "۱۴۰۴",
    published: true,
    order: 0,
  };
  const foundCatalog = await prisma.catalog.findFirst({
    where: { title: catalogData.title },
    select: { id: true },
  });
  if (foundCatalog) await prisma.catalog.update({ where: { id: foundCatalog.id }, data: catalogData });
  else await prisma.catalog.create({ data: catalogData });

  for (const b of BANNERS) {
    const found = await prisma.banner.findFirst({
      where: { position: b.position },
      select: { id: true },
    });
    if (found) await prisma.banner.update({ where: { id: found.id }, data: b });
    else await prisma.banner.create({ data: b });
  }

  for (const c of CONTENTS) {
    const { key, ...rest } = c;
    await prisma.content.upsert({ where: { key }, update: rest, create: { ...rest, key } });
  }
  console.log(`🎬 ویدیو، کاتالوگ، بنر و ${CONTENTS.length} متن پویا ثبت شد`);
  console.log("✅ داده اولیه با موفقیت درج شد");
}

main()
  .catch((e) => {
    console.error("❌ درج داده اولیه ناموفق بود:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });







