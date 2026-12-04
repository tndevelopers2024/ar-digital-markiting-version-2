import { notFound } from "next/navigation";
import { requireEditor } from "@/lib/cms/auth";
import { listArticles } from "@/lib/cms/posts";
import { PostEditor } from "@/components/admin/PostEditor";
import { StudioHeader } from "@/components/admin/StudioHeader";
export default async function EditPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireEditor();
  const { id } = await params;
  const post =
    id === "new"
      ? null
      : ((await listArticles()).find((post) => post.id === id) ?? notFound());
  return (
    <>
      <StudioHeader />
      <PostEditor key={id} record={post} />
    </>
  );
}
