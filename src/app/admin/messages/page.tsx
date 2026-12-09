import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "پیام‌ها" };

export default function AdminMessagesPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="messages" />
      <ResourceManager resource="messages" />
    </div>
  );
}
