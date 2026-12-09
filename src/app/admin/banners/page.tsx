import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "بنرها" };

export default function AdminBannersPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="banners" />
      <ResourceManager resource="banners" />
    </div>
  );
}
