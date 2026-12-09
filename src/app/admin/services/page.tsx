import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "خدمات" };

export default function AdminServicesPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="services" />
      <ResourceManager resource="services" />
    </div>
  );
}
