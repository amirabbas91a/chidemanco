import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "وبلاگ" };

export default function AdminPostsPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="posts" />
      <ResourceManager resource="posts" />
    </div>
  );
}
