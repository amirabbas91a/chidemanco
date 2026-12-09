import Link from "next/link";

/**
 * بخش محتوای سئوی صفحه اصلی — متن واقعی و قابل ایندکس برای گوگل.
 * هدف: صفحه اصلی برای عبارت «مبلمان اداری» و عبارت‌های مرتبط
 * (پارتیشن اداری، میز مدیریت، صندلی اداری، مبلمان اداری تهران)
 * محتوای قابل‌خواندن داشته باشد، نه فقط کارت و تصویر.
 * لینک‌های داخلی به دسته‌های اصلی، توزیع اعتبار صفحه اصلی را تقویت می‌کنند.
 */

const FAQS = [
  {
    q: "قیمت مبلمان اداری چطور تعیین می‌شود؟",
    a: "قیمت مبلمان اداری به متریال، ابعاد، نوع روکش و حجم سفارش بستگی دارد. در چیدمان، پس از بازدید رایگان از محل و طراحی سه‌بعدی، قیمت نهایی به‌صورت شفاف و پیش از تولید اعلام می‌شود؛ پس هزینه‌ی پنهانی در کار نیست.",
  },
  {
    q: "آیا بازدید و مشاوره رایگان است؟",
    a: "بله. بازدید از محل، اندازه‌گیری و مشاوره‌ی طراحی فضای اداری در تهران رایگان است و پیش از هر سفارشی، طرح سه‌بعدی فضای کار به شما نشان داده می‌شود.",
  },
  {
    q: "تحویل و نصب مبلمان اداری چقدر طول می‌کشد؟",
    a: "میانگین زمان تحویل سفارش‌های تولیدی حدود ۲۱ روز کاری است. سفارش‌های آماده‌ی فروشگاه آنلاین معمولاً سریع‌تر ارسال می‌شوند و نصب در محل توسط تیم چیدمان انجام می‌شود.",
  },
  {
    q: "مبلمان اداری چیدمان چه گارانتی دارد؟",
    a: "محصولات چیدمان ضمانت کیفیت دارند و خدمات پس از فروش شامل تعمیر و تامین قطعات پس از تحویل نیز ارائه می‌شود.",
  },
  {
    q: "مبلمان اداری برای چه فضاهایی مناسب است؟",
    a: "برای دفاتر مدیریتی، فضای کار اشتراکی، اتاق کنفرانس، آموزشگاه‌ها و سازمان‌های بزرگ؛ از پارتیشن اداری و میز مدیریت تا صندلی ارگونومیک، کمد و فایلینگ و مبل انتظار.",
  },
];

const LINKS = [
  { href: "/products/c/office-partition", label: "پارتیشن اداری" },
  { href: "/products/c/manager-desk", label: "میز مدیریت" },
  { href: "/products/c/expert-desk", label: "میز کارشناسی" },
  { href: "/products/c/conference-table", label: "میز کنفرانس" },
  { href: "/products/c/manager-chair", label: "صندلی مدیریت" },
  { href: "/products/c/expert-chair", label: "صندلی کارشناسی" },
  { href: "/products/c/office-cabinet", label: "کمد اداری" },
  { href: "/products/c/filing", label: "فایلینگ" },
  { href: "/projects", label: "پروژه‌های اجرا شده" },
  { href: "/blog", label: "مقالات مبلمان اداری" },
  { href: "/services", label: "خدمات طراحی و اجرا" },
  { href: "/contact", label: "تماس و بازدید رایگان" },
];

export function SeoSection() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="section-py relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <div className="container-luxe">
        <div className="glass relative overflow-hidden rounded-[2rem] p-6 md:p-10">
          <h2 className="text-balance text-2xl font-black leading-[1.6] text-white md:text-3xl">
            مبلمان اداری در تهران؛ طراحی، تولید و اجرای فضای کار حرفه‌ای
          </h2>
          <p className="mt-5 text-[13.5px] leading-[2.2] text-white/65">
            چیدمان، تولیدکننده‌ی مبلمان اداری در تهران است: از طراحی فضای کار و
            مشاوره‌ی چیدمان تا تولید، تحویل و نصب در محل. اگر دنبال{" "}
            <strong className="text-white">مبلمان اداری</strong> باکیفیت برای
            دفتر کار، سازمان یا استارتاپ خود هستید، می‌توانید پارتیشن اداری،
            میز مدیریت و کارشناسی، صندلی ارگونومیک، کمد و فایلینگ و مبل انتظار
            را در یک مجموعه، با یک طرح یکپارچه سفارش دهید؛ بدون اینکه مجبور
            باشید هر قطعه را از یک فروشنده‌ی جدا بخرید.
          </p>
          <h3 className="mt-8 text-lg font-black leading-[1.8] text-white">
            پارتیشن اداری، میز اداری و صندلی اداری؛ سه ستون یک فضای کار خوب
          </h3>
          <p className="mt-3 text-[13.5px] leading-[2.2] text-white/65">
            پارتیشن اداری شیشه‌ای و دوجداره، فضا را بدون از دست رفتن نور، به
            اتاق‌های کاربردی تقسیم می‌کند. میز اداری ارگونومیک و صندلی اداری
            استاندارد، بهره‌وری و سلامت کارکنان را بالا می‌برند و کمد و فایلینگ
            منظم، نظم فضای کار را حفظ می‌کند. در چیدمان، همه‌ی این اجزا پیش از
            تولید، در قالب طرح سه‌بعدی به شما نشان داده می‌شوند تا پیش از ساخت،
            نتیجه‌ی نهایی را ببینید.
          </p>
          <p className="mt-3 text-[13.5px] leading-[2.2] text-white/65">
            برای شروع، دسته‌ی موردنظرتان را انتخاب کنید یا از{" "}
            <Link href="/projects" className="text-gold-200 underline underline-offset-4">
              پروژه‌های اجرا شده
            </Link>{" "}
            چیدمان دیدن کنید؛ نمونه‌کارهای واقعی، بهترین معیار برای سنجش کیفیت
            اجرا هستند.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-block rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[12px] text-white/70 transition-colors hover:border-gold-400/50 hover:text-gold-200"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-balance text-2xl font-black leading-[1.6] text-white md:text-[1.7rem]">
            سوالات متداول درباره‌ی مبلمان اداری
          </h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
                <h3 className="text-[14px] font-bold leading-[1.9] text-white">{f.q}</h3>
                <p className="mt-2 text-[12.5px] leading-[2.1] text-white/60">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
