import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "کاربران و مدیران" };

export default function AdminUsersPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="users" />
      <ResourceManager resource="users" />
    </div>
  );
}
