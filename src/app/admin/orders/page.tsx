import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "سفارش‌ها" };

export default function AdminOrdersPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="orders" />
      <ResourceManager resource="orders" />
    </div>
  );
}
