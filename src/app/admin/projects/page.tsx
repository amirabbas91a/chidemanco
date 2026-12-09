import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "پروژه‌ها" };

export default function AdminProjectsPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="projects" />
      <ResourceManager resource="projects" />
    </div>
  );
}
