import { notFound } from "next/navigation";
import { publishedArticle } from "@/lib/cms/posts";
import { BlogArticle } from "@/components/pages/BlogArticle";
import { pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";
async function findPost({params}: Props) {
  const {slug} = await params;
  return await publishedArticle(slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const post = await findPost(props);
  const metadata = pageMetadata(post.seoTitle || post.title, post.seoDescription || post.summary, `/blogs/${post.slug}`);
  metadata.openGraph = { ...metadata.openGraph, type: "article" };
  if (post.card.src) {
    metadata.openGraph = { ...metadata.openGraph, images: [{ url: post.card.src, alt: post.card.alt }] };
    metadata.twitter = { ...metadata.twitter, images: [post.card.src] };
  }
  return metadata;
}
export default async function BlogPage(props: Props) {
  const post = await findPost(props);
  return <BlogArticle post={post} id={post.id}/>;
}
