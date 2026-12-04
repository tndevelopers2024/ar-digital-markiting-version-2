import Link from "next/link";
import sanitize from "sanitize-html";
import { PageHero } from "./PageHero";
import { PageImage } from "./PageImage";
import { BlogCards } from "./BlogCards";
import { JsonLd } from "@/components/ui/JsonLd";
import { config } from "@/lib/config";
import type { Article } from "@/lib/cms/article";
import { originalBody } from "@/lib/cms/posts";

export function BlogArticle({
  post,
  id,
  preview = false,
}: {
  post: Article;
  id: string;
  preview?: boolean;
}) {
  const original = originalBody(id, post.body);
  const headings: string[] = [];
  const body = post.body.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, text: string) => {
    headings.push(sanitize(text, { allowedTags: [], allowedAttributes: {} }));
    return `<h2 id="part-${headings.length}">${text}</h2>`;
  });
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    author: { "@type": "Organization", name: config.name },
    mainEntityOfPage: `${config.url}/blogs/${post.slug}`,
  };
  return (
    <>
      {!preview && <JsonLd data={schema} />}
      <PageHero
        imageSrc={post.heroSrc || post.card.src || "/images/pages/blogs.webp"}
        title={post.title}
        description={post.summary}
        breadcrumbs={[
          { label: "Blogs", href: "/blogs" },
          { label: post.category || "Article" },
        ]}
      />
      <div className="section-container blog-article-layout">
        <aside>
          {(original?.guide.headings ?? headings).length > 0 && (
            <p>IN THIS BLOG</p>
          )}
          {(original?.guide.headings ?? headings).map((heading, i) => (
            <a key={i} href={`#part-${i + 1}`}>
              {original ? (
                heading
              ) : (
                <span dangerouslySetInnerHTML={{ __html: heading }} />
              )}
            </a>
          ))}
        </aside>
        <article className="blog-article">
          <p className="article-byline">
            By {config.name}
            {post.minutes && ` · ${post.minutes.toLowerCase()}`}
          </p>
          {original ? (
            <>
              {original.imageKey && (
                <PageImage imageKey={original.imageKey} compact />
              )}
              {original.paragraphs.map((text, i) => (
                <section id={`part-${i + 1}`} key={i}>
                  <h2>{original.guide.headings[i]}</h2>
                  <p>{text}</p>
                </section>
              ))}
              <section className="article-checklist">
                <h2>A quick check for your business</h2>
                <ul>
                  {original.guide.checklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="article-takeaway">
                <span>ONE THING TO TAKE AWAY</span>
                <p>{original.guide.takeaway}</p>
                <Link href={`/services/${original.guide.service}`}>
                  Explore the related service
                </Link>
              </section>
            </>
          ) : (
            <div
              className="cms-article-body"
              dangerouslySetInnerHTML={{ __html: body }}
            />
          )}
          <Link className="inner-text-link" href="/blogs">
            ← Back to all blogs
          </Link>
        </article>
      </div>
      {!preview && (
        <section className="inner-section section-container more-blogs">
          <h2>More blogs</h2>
          <BlogCards exclude={post.slug} limit={3} />
        </section>
      )}
    </>
  );
}
