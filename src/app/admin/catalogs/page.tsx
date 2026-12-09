import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "کاتالوگ‌ها" };

export default function AdminCatalogsPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="catalogs" />
      <ResourceManager resource="catalogs" />
    </div>
  );
}
