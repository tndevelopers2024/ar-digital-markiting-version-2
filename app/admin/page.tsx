import Form from "next/form";
import Link from "next/link";
import { redirect } from "next/navigation";
import { StudioHeader } from "@/components/admin/StudioHeader";
import { Pagination } from "@/components/ui/Pagination";
import { requireEditor } from "@/lib/cms/auth";
import { collections } from "@/lib/cms/db";
import { studioPosts, type PostStatus } from "@/lib/cms/posts";

const perPage = 25;
const filters: { label: string; status: PostStatus | null }[] = [
  { label: "All", status: null },
  { label: "Published", status: "published" },
  { label: "Drafts", status: "draft" },
];
const count = new Intl.NumberFormat("en");

// The list's address, so search, filter and page survive reloads and the back button.
function listHref(search: string, status: PostStatus | null, page = 1) {
  const query = new URLSearchParams();
  if (search) query.set("q", search);
  if (status) query.set("status", status);
  if (page > 1) query.set("page", String(page));
  const text = query.toString();
  return text ? `/admin?${text}` : "/admin";
}

export default async function Studio({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await requireEditor();
  const params = await searchParams;
  const search = (typeof params.q === "string" ? params.q : "")
    .trim()
    .slice(0, 100);
  const status =
    params.status === "published" || params.status === "draft"
      ? params.status
      : null;
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const { media } = await collections();
  const [list, mediaCount] = await Promise.all([
    studioPosts({ search, status, page, perPage }),
    media.countDocuments(),
  ]);
  const pages = Math.max(1, Math.ceil(list.matching / perPage));
  // An old link can point past the last page; show the last page instead.
  if (page > pages) redirect(listHref(search, status, pages));
  const total = list.published + list.drafts;
  const first = (page - 1) * perPage + 1;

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
        {params.deleted && (
          <p role="status" className="cms-banner-note">
            Post deleted.
          </p>
        )}
        <div className="cms-summary-grid" aria-label="Studio overview">
          <div className="cms-stat">
            <span>Published posts</span>
            <strong>{count.format(list.published)}</strong>
          </div>
          <div className="cms-stat">
            <span>Drafts</span>
            <strong>{count.format(list.drafts)}</strong>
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
        {total === 0 ? (
          <div className="cms-empty">
            <h2>No blog posts yet</h2>
            <p>Write your first article, then preview it before publishing.</p>
            <Link className="cms-primary" href="/admin/blogs/new">
              Create post
            </Link>
          </div>
        ) : (
          <>
            <div className="cms-list-tools">
              <Form action="/admin" role="search" className="cms-search">
                <input
                  type="search"
                  name="q"
                  defaultValue={search}
                  placeholder="Search by title or URL…"
                  aria-label="Search posts"
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={100}
                />
                {status && <input type="hidden" name="status" value={status} />}
                <button type="submit">Search</button>
              </Form>
              <nav className="cms-filter" aria-label="Filter posts">
                {filters.map((filter) => (
                  <Link
                    key={filter.label}
                    href={listHref(search, filter.status)}
                    aria-current={filter.status === status ? "page" : undefined}
                  >
                    {filter.label}
                  </Link>
                ))}
              </nav>
            </div>
            <p className="cms-results" role="status">
              {!list.rows.length
                ? "No posts found"
                : `${pages > 1 ? `Showing ${count.format(first)}–${count.format(first + list.rows.length - 1)} of ` : ""}${count.format(list.matching)} ${status ? `${status} ` : ""}${list.matching === 1 ? "post" : "posts"}`}
              {search && <> matching “{search}”</>}
              {search && (
                <>
                  {" · "}
                  <Link href={listHref("", status)}>Clear search</Link>
                </>
              )}
            </p>
            {list.rows.length > 0 ? (
              <div className="cms-list">
                {list.rows.map((post) => (
                  <Link
                    className="cms-row"
                    key={post.id}
                    href={`/admin/blogs/${post.id}`}
                  >
                    <div>
                      <strong>{post.title}</strong>
                      <small>/blogs/{post.slug}</small>
                    </div>
                    <span>{post.status}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="cms-empty">
                <h2>No posts found</h2>
                <p>
                  {search
                    ? "Check the spelling, or search for a shorter part of the title."
                    : `There are no ${status} posts yet.`}
                </p>
                <Link href="/admin">Show all posts</Link>
              </div>
            )}
            <Pagination
              className="cms-pager"
              label="Post list pages"
              page={page}
              pages={pages}
              href={(n) => listHref(search, status, n)}
            />
          </>
        )}
      </div>
    </>
  );
}
