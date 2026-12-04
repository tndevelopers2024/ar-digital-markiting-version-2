import Image from "next/image";
import Link from "next/link";
import { publishedArticleList, type PublishedSummary } from "@/lib/cms/posts";

// Pass posts to show a page you already fetched; otherwise it fetches the newest `limit` posts.
export async function BlogCards({ exclude, showImages = true, limit, posts: page }: { exclude?: string; showImages?: boolean; limit?: number; posts?: PublishedSummary[] }) {
  const posts = page ?? (await publishedArticleList({ limit, exclude })).posts;
  return <div className="blog-list-grid">{posts.map(post => <article key={post.slug}>
    <Link data-cursor="Read" href={`/blogs/${post.slug}`}>
      {showImages && !exclude && post.card.src && <div className="listing-photo blog-listing-photo">
        <Image src={post.card.src} alt={post.card.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </div>}
      <div className="blog-card-copy">
        <p className="insight-meta"><span>{post.category}</span><span>{post.minutes}</span></p>
        <h2>{post.title}</h2><p>{post.summary}</p><span className="inner-text-link">Read blog</span>
      </div>
    </Link>
  </article>)}</div>;
}
