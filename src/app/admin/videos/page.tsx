import { AdminHeading } from "@/components/admin/AdminHeading";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "ویدیوها" };

export default function AdminVideosPage() {
  return (
    <div className="space-y-5">
      <AdminHeading resource="videos" />
      <ResourceManager resource="videos" />
    </div>
  );
}
