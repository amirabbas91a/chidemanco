import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";
import { getCategoryOptions } from "@/lib/adminStats";

export const dynamic = "force-dynamic";
export const metadata = { title: "محصولات" };

export default async function AdminProductsPage() {
  const categories = await getCategoryOptions();
  return (
    <div className="space-y-5">
      <AdminHeading resource="products" />
      <ResourceManager resource="products" categories={categories} />
    </div>
  );
}
