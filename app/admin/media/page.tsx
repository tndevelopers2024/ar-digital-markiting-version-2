import Link from "next/link";
import { StudioHeader } from "@/components/admin/StudioHeader";
import { MediaManager } from "@/components/admin/MediaManager";
import { requireEditor } from "@/lib/cms/auth";
import { collections } from "@/lib/cms/db";

export default async function AdminMediaPage() {
  await requireEditor();
  const { media } = await collections();
  const rows = await media
    .find({}, { projection: { _id: 1, name: 1 } })
    .sort({ createdAt: -1 })
    .toArray();
  const items = rows.map((row) => ({
    id: row._id,
    src: "/media/" + row._id,
    name: row.name,
  }));

  return (
    <>
      <StudioHeader />
      <div className="cms-shell">
        <Link href="/admin" className="cms-back">
          <span aria-hidden="true">←</span> Blog posts
        </Link>
        <MediaManager initial={items} />
      </div>
    </>
  );
}
