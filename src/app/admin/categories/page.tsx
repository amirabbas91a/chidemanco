import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";
import { getCategoryOptions } from "@/lib/adminStats";

export const dynamic = "force-dynamic";
export const metadata = { title: "دسته‌بندی‌ها" };

export default async function AdminCategoriesPage() {
  const categories = await getCategoryOptions();
  return (
    <div className="space-y-5">
      <AdminHeading resource="categories" />
      <ResourceManager resource="categories" categories={categories} />
    </div>
  );
}
