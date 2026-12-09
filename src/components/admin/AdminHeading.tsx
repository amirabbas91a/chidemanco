import { RESOURCE_UI } from "@/lib/adminFields";

/** سرصفحه یکسان صفحه‌های پنل */
export function AdminHeading({ resource }: { resource: string }) {
  const ui = RESOURCE_UI[resource];
  if (!ui) return null;
  return (
    <header>
      <h1 className="text-[17px] font-black text-white sm:text-[19px]">
        مدیریت <span className="text-gradient-gold">{ui.title}</span>
      </h1>
    </header>
  );
}
