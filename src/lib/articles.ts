/**
 * مقالات ایستای سئو — مسیر /articles
 * چرا ایستا؟ بلاگ سایت (/blog) از پایگاه داده خوانده می‌شود و ورود
 * ادمین با اطلاعات سید از این محیط کار نکرد، و اتصال مستقیم به
 * پایگاه داده هم از این ماشین برقرار نشد. پس مقالات روزانه به‌صورت
 * کد منتشر می‌شوند: هر روز یک مقاله به این فایل اضافه و دیپلوی می‌شود.
 * مقاله‌ها در سایت‌مپ هم می‌آیند، پس گوگل آن‌ها را ایندکس می‌کند.
 * قانون‌های محتوایی (برای همه‌ی مقالات روزانه):
 * - تمرکز اصلی: «مبلمان اداری» و زیرشاخه‌هایش، با لحن تبلیغاتیِ
 *   مفید: راهنمای خرید، مقایسه و پاسخ به سوال واقعی خریدار، نه
 *   فقط شعار. در پایان هر مقاله، دعوت به بازدید رایگان و تماس هست.
 * - بدون ادعای «۵ سال گارانتی»، بدون قیمت مشخصِ ساخته‌شده، بدون
 *   آمار و نظر مشتریِ ساخته‌شده، بدون تکرار مقاله‌های قبلی.
 * - هر مقاله حداقل یک لینک داخلی به دسته/محصول مرتبط دارد.
 */

export type ArticleFaq = { q: string; a: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  cover: string;
  date: string; // YYYY-MM-DD
  readTime: number;
  seoTitle: string;
  seoDescription: string;
  faqs: ArticleFaq[];
  content: string; // HTML — فقط تگ‌های h2/h3/p/ul/ol/li/a/strong/blockquote
};

export const ARTICLES: Article[] = [];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticleSlugs(): string[] {
  return ARTICLES.map((a) => a.slug);
}
