import { defaults as copy } from "@/lib/cms/content/blogs";
import { PageIntro, PageCTA } from "@/components/pages/PageParts";
import { BlogCards } from "@/components/pages/BlogCards";
import { pageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(seoTitle, seoDescription, "/blogs");
}
export default function BlogsPage(){
return <><PageIntro label="Blogs" title={copy.title} description={copy.description}/><section id="page-content" className="section-container blog-directory" aria-label="Latest blogs"><BlogCards/></section><PageCTA title={copy.title2}/></>}
