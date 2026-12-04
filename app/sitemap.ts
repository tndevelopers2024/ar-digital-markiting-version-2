import type { MetadataRoute } from "next";
import { servicePages, siteFeatures } from "@/lib/config";
import { publishedArticles } from "@/lib/cms/posts";
export const dynamic = "force-dynamic";
import { site } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 if (!site.indexable) return [];
 const paths=["", "/about", "/services", "/portfolio", "/team", "/blogs", "/contact", "/privacy-policy", "/terms-and-conditions", ...servicePages.map(s=>`/services/${s.slug}`), ...(siteFeatures.servicePages ? ["/services/performance-marketing", "/services/social-media-marketing", "/services/content-marketing", "/services/search-engine-optimisation"] : []), ...(await publishedArticles()).map(post=>`/blogs/${post.slug}`)];
 return paths.map(path=>({url:`${site.url}${path}`,changeFrequency:"monthly",priority:path?0.7:1}));
}
