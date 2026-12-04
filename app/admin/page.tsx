import Link from "next/link";
import { StudioHeader } from "@/components/admin/StudioHeader";
import { sameArticle } from "@/lib/cms/article";
import { requireEditor } from "@/lib/cms/auth";
import { collections } from "@/lib/cms/db";
import { listArticles } from "@/lib/cms/posts";

export default async function Studio() {
  await requireEditor();
  const { media } = await collections();
  const [posts, mediaCount] = await Promise.all([
    listArticles(),
    media.countDocuments(),
  ]);
  const publishedCount = posts.filter((post) => Boolean(post.live)).length;
  const draftCount = posts.length - publishedCount;

  return (
    <>
      <StudioHeader />
      <div className="cms-shell">
        <div className="cms-titlebar">
          <div>
            <h1>Blog posts</h1>
            <p className="cms-subtitle">
              Create, edit, preview, and publish articles for the website.
            </p>
          </div>
          <Link className="cms-primary" href="/admin/blogs/new">
            Create post
          </Link>
        </div>
        <div className="cms-summary-grid" aria-label="Studio overview">
          <div className="cms-stat">
            <span>Published posts</span>
            <strong>{publishedCount}</strong>
          </div>
          <div className="cms-stat">
            <span>Drafts</span>
            <strong>{draftCount}</strong>
          </div>
          <Link href="/admin/media" className="cms-stat cms-stat-link">
            <span>Uploaded media</span>
            <strong>{mediaCount}</strong>
          </Link>
          <Link href="/admin/settings" className="cms-stat cms-stat-link">
            <span>Site settings</span>
            <strong>Contact &amp; social</strong>
          </Link>
        </div>
        <div className="cms-list">
          {posts.map((post) => (
            <Link
              className="cms-row"
              key={post.id}
              href={`/admin/blogs/${post.id}`}
            >
              <div>
                <strong>{post.draft.title}</strong>
                <small>/blogs/{post.draft.slug}</small>
              </div>
              <span>
                {!post.live
                  ? "Draft"
                  : sameArticle(post.live, post.draft)
                    ? "Published"
                    : "Unpublished edits"}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
