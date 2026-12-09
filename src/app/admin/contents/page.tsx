import { SiteTextsEditor } from "@/components/admin/SiteTextsEditor";

export const dynamic = "force-dynamic";
export const metadata = { title: "متن‌های سایت" };

export default function AdminContentsPage() {
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[17px] font-black text-white sm:text-[19px]">
          مدیریت <span className="text-gradient-gold">متن‌های سایت</span>
        </h1>
        <p className="mt-1.5 text-[11.5px] leading-6 text-white/45">
          هر متنی که در سایت دیده می‌شود از همین صفحه قابل تغییر است — نام برند، شماره تلفن، نشانی،
          آیتم‌های منو، عنوان بخش‌ها و متن دکمه‌ها. اگر مقدار یک فیلد را خالی بگذارید، آن متن در سایت
          نمایش داده نمی‌شود.
        </p>
      </header>
      <SiteTextsEditor />
    </div>
  );
}
