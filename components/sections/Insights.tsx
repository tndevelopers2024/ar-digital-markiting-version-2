import { defaults as copy } from "@/lib/cms/content/home-blogs";
import Image from "next/image";
import Link from "next/link";
import { blogSlugs, homeImages } from "@/lib/config";
import { Section } from "@/components/ui/Section";
import { publishedArticleList } from "@/lib/cms/posts";
import { blogPosts } from "@/lib/blog-data";
export async function Insights() {
 // New posts come first, then built-in ones, so the newest 3 plus every built-in post
 // covers both cases: 3+ new posts, or fewer with featured built-in posts filling in.
 const { posts: all } = await publishedArticleList({ limit: 3 + blogPosts.length });
 const newPosts = all.filter(post => !blogPosts.some(seed => seed.slug === post.id));
 const featured = [...newPosts, ...blogSlugs.flatMap(id => all.filter(post => post.id === id))];
 const posts = [...featured, ...all.filter(post => !featured.includes(post))].slice(0,3);
 const photos=[homeImages.blogConversion, homeImages.branding, homeImages.analytics];
 return <Section id="insights" className="insights section-container batch-section"><div className="section-heading" data-reveal><div><h2 id="insights-heading">{copy.heading}<span>{copy.label}</span></h2><p className="section-description">{copy.paragraph}<br className="description-break"/>{" "}{copy.paragraph2}</p></div></div><div className="insights-grid">{posts.map(item=>{const index = blogSlugs.findIndex(id => id === item.id);
 const original = blogPosts.find(post => post.slug === item.id);
 const photo = index >= 0 && original?.card.src === item.card.src && original.card.alt === item.card.alt ? photos[index] : item.card;
 return <article className="insight-card" key={item.title} data-reveal><div className="insight-art home-blog-photo">{photo.src && <Image {...photo} alt={photo.alt} fill sizes="(max-width: 767px) 100vw, 30vw"/>}</div><div className="insight-copy"><p className="insight-meta"><span>{item.category}</span><span>{item.minutes}</span></p><h3>{item.title}</h3><p>{item.summary}</p><Link className="blog-read-link" href={`/blogs/${item.slug}`}>{copy.linkText}</Link></div></article>})}</div><Link className="all-services-link" href="/blogs">{copy.linkText2}</Link></Section>;
}
