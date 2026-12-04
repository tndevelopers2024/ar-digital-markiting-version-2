import { notFound } from "next/navigation";
import { defaults as copy } from "@/lib/cms/content/blogs";
import { PageIntro, PageCTA } from "@/components/pages/PageParts";
import { BlogCards } from "@/components/pages/BlogCards";
import { Pagination } from "@/components/ui/Pagination";
import { publishedArticleList } from "@/lib/cms/posts";
import { pageMetadata } from "@/lib/page-metadata";

const perPage = 12;
type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };
// No ?page means page 1; anything other than a whole number is not a page.
function pageNumber(value: string | string[] | undefined) {
  if (value === undefined) return 1;
  return typeof value === "string" && /^[1-9]\d{0,5}$/.test(value) ? Number(value) : null;
}
const pageHref = (page: number) => (page > 1 ? `/blogs?page=${page}` : "/blogs");

export async function generateMetadata({ searchParams }: Props) {
  const page = pageNumber((await searchParams).page) ?? 1;
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(page > 1 ? `${seoTitle} – Page ${page}` : seoTitle, seoDescription, pageHref(page));
}
export default async function BlogsPage({ searchParams }: Props) {
  const page = pageNumber((await searchParams).page);
  if (!page) notFound();
  const { posts, total } = await publishedArticleList({ offset: (page - 1) * perPage, limit: perPage });
  const pages = Math.max(1, Math.ceil(total / perPage));
  if (page > pages) notFound();
  return <><PageIntro label="Blogs" title={copy.title} description={copy.description}/><section id="page-content" className="section-container blog-directory" aria-label="Latest blogs"><BlogCards posts={posts}/><Pagination className="blog-pagination" label="Blog pages" page={page} pages={pages} href={pageHref}/></section><PageCTA title={copy.title2}/></>;
}
