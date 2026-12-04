import Link from "next/link";
import { notFound } from "next/navigation";
import { requireEditor } from "@/lib/cms/auth";
import { listArticles } from "@/lib/cms/posts";
import { BlogArticle } from "@/components/pages/BlogArticle";
export default async function Preview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireEditor();
  const { id } = await params;
  const post =
    (await listArticles()).find((post) => post.id === id) ?? notFound();
  return (
    <>
      <div className="cms-previewbar">
        Draft preview <Link href={`/admin/blogs/${id}`}>Back to editor</Link>
      </div>
      <BlogArticle post={post.draft} id={id} preview />
    </>
  );
}
