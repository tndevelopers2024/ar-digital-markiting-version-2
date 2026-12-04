import "server-only";
import { cache } from "react";
import { randomUUID } from "node:crypto";
import { connection } from "next/server";
import { MongoServerError } from "mongodb";
import sanitize from "sanitize-html";
import { blogPosts, type BlogPost } from "@/lib/blog-data";
import { innerPageImages } from "@/lib/config";
import {
  articleSchema,
  localImage,
  sameArticle,
  type Article,
  type ArticleRecord,
} from "./article";
import { collections } from "./db";

function escape(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function importArticle(post: BlogPost): Article {
  const figure = post.imageKey && innerPageImages[post.imageKey];
  const parts = post.paragraphs.map(
    (paragraph, i) =>
      `<h2>${escape(post.guide.headings[i])}</h2><p>${escape(paragraph)}</p>`,
  );
  const body = [
    ...(figure
      ? [
          `<img src="${escape(figure.src)}" alt="${escape(figure.alt)}"><h2>${escape(figure.title)}</h2><p>${escape(figure.caption)}</p>`,
        ]
      : []),
    ...parts,
    "<h2>A quick check for your business</h2>",
    "<ul>" +
      post.guide.checklist
        .map((item) => `<li><p>${escape(item)}</p></li>`)
        .join("") +
      "</ul>",
    `<h2>One thing to take away</h2><p>${escape(post.guide.takeaway)}</p><p><a href="/services/${post.guide.service}">Explore the related service</a></p>`,
  ].join("");
  return {
    title: post.title,
    slug: post.slug,
    category: post.category,
    minutes: post.minutes,
    summary: post.summary,
    card: post.card,
    heroSrc: post.heroSrc ?? `/images/unique/header-${post.imageKey}.jpg`,
    body,
    seoTitle: "",
    seoDescription: "",
  };
}

const seeds = blogPosts.map((post) => ({
  id: post.slug,
  article: importArticle(post),
}));
export function originalBody(id: string, body: string) {
  if (seeds.find((seed) => seed.id === id)?.article.body === body)
    return blogPosts.find((post) => post.slug === id);
}

export const listArticles = cache(async (): Promise<ArticleRecord[]> => {
  const { posts } = await collections();
  const rows = await posts
    .find(
      {},
      { projection: { _id: 1, version: 1, draft: 1, live: 1, deleted: 1 } },
    )
    .sort({ position: -1, _id: 1 })
    .toArray();
  const deletedIds = new Set(
    rows.filter((row) => row.deleted).map((row) => row._id),
  );
  const stored: ArticleRecord[] = rows
    .filter((row) => !row.deleted)
    .map((row) => ({
      id: row._id,
      version: row.version,
      draft: row.draft,
      live: row.live,
    }));
  const byId = new Map(stored.map((record) => [record.id, record]));
  const seedIds = new Set(seeds.map((seed) => seed.id));
  return [
    ...stored.filter((post) => !seedIds.has(post.id)),
    ...seeds
      .filter(({ id }) => !deletedIds.has(id))
      .map(
        ({ id, article }) =>
          byId.get(id) ?? { id, version: 0, draft: article, live: article },
      ),
  ];
});

type PublishedSummary = Pick<
  Article,
  "slug" | "title" | "summary" | "minutes" | "category" | "card"
> & { id: string };
function summary(
  id: string,
  post: Omit<Article, "body" | "heroSrc" | "seoTitle" | "seoDescription">,
): PublishedSummary {
  const { slug, title, summary, minutes, category, card } = post;
  return { id, slug, title, summary, minutes, category, card };
}

export const publishedArticles = cache(
  async (): Promise<PublishedSummary[]> => {
    await connection();
    const { posts } = await collections();
    const rows = await posts
      .find(
        {},
        {
          projection: {
            _id: 1,
            "live.slug": 1,
            "live.title": 1,
            "live.summary": 1,
            "live.minutes": 1,
            "live.category": 1,
            "live.card": 1,
          },
        },
      )
      .sort({ position: -1, _id: 1 })
      .toArray();
    const overrides = new Map(
      rows.map((row) => [
        row._id,
        row.live ? summary(row._id, row.live) : null,
      ]),
    );
    const seedIds = new Set(seeds.map((seed) => seed.id));
    const newPosts = Array.from(overrides).flatMap(([id, post]) =>
      !seedIds.has(id) && post ? [post] : [],
    );
    return [
      ...newPosts,
      ...seeds.flatMap((seed) => {
        if (!overrides.has(seed.id)) return [summary(seed.id, seed.article)];
        const post = overrides.get(seed.id);
        return post ? [post] : [];
      }),
    ];
  },
);

export const publishedArticle = cache(
  async (slug: string): Promise<(Article & { id: string }) | null> => {
    const { posts } = await collections();
    const bySlug = await posts.findOne({ live_slug: slug });
    if (bySlug?.live) return { ...bySlug.live, id: bySlug._id };
    const byId = await posts.findOne(
      { _id: slug },
      { projection: { _id: 1 } },
    );
    if (byId) return null;
    const seed = seeds.find((seed) => seed.article.slug === slug);
    return seed ? { ...seed.article, id: seed.id } : null;
  },
);

export function cleanArticleBody(body: string) {
  return sanitize(body, {
    allowedTags: [
      "p",
      "br",
      "h2",
      "h3",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "blockquote",
      "ul",
      "ol",
      "li",
      "a",
      "img",
      "hr",
    ],
    allowedAttributes: { a: ["href"], img: ["src", "alt"], ol: ["start"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    exclusiveFilter: (frame) =>
      frame.tag === "img" && !localImage.test(frame.attribs.src ?? ""),
  });
}
export type SaveMode = "draft" | "publish" | "unpublish";
export type SaveResult =
  | { error: string }
  | { id: string; version: number; live: boolean; unpublishedEdits: boolean };
export async function saveArticle(
  id: string | null,
  version: number,
  input: Article,
  mode: SaveMode,
): Promise<SaveResult> {
  const parsed = articleSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const article = parsed.data;
  if (!originalBody(id ?? "", article.body))
    article.body = cleanArticleBody(article.body);
  if (
    mode === "publish" &&
    (!sanitize(article.body, {
      allowedTags: [],
      allowedAttributes: {},
    }).trim() ||
      !article.summary.trim())
  )
    return { error: "Add a summary and article text before publishing." };
  if (mode === "publish" && article.card.src && !article.card.alt.trim())
    return { error: "Describe the featured image before publishing." };
  const key = id ?? randomUUID();
  const { posts } = await collections();
  const previous = await posts.findOne(
    { _id: key },
    { projection: { version: 1, live: 1, deleted: 1 } },
  );
  if (previous?.deleted)
    return { error: "This post was deleted. Go back to the post list." };
  const seed = seeds.find((seed) => seed.id === key);
  if (
    Number(previous?.version ?? 0) !== version ||
    (id && !seed && !previous)
  )
    return {
      error: "This post changed in another editor. Reload before saving.",
    };
  const conflict = await posts.findOne(
    {
      _id: { $ne: key },
      $or: [{ live_slug: article.slug }, { draft_slug: article.slug }],
    },
    { projection: { _id: 1 } },
  );
  const deletedSeeds = new Set(
    (
      await posts
        .find(
          { _id: { $in: seeds.map((seed) => seed.id) }, deleted: true },
          { projection: { _id: 1 } },
        )
        .toArray()
    ).map((row) => row._id),
  );
  if (
    conflict ||
    seeds.some(
      (seed) =>
        seed.id !== key &&
        !deletedSeeds.has(seed.id) &&
        seed.article.slug === article.slug,
    )
  )
    return { error: "Another article already uses this URL." };
  const live: Article | null =
    mode === "publish"
      ? article
      : mode === "unpublish"
        ? null
        : previous
          ? previous.live
          : (seed?.article ?? null);
  try {
    if (version === 0) {
      await posts.insertOne({
        _id: key,
        version: 1,
        draft: article,
        live,
        draft_slug: article.slug,
        live_slug: live?.slug ?? null,
        position: Date.now(),
      });
    } else {
      const updated = await posts.updateOne(
        { _id: key, version },
        {
          $set: {
            version: version + 1,
            draft: article,
            live,
            draft_slug: article.slug,
            live_slug: live?.slug ?? null,
          },
        },
      );
      if (!updated.matchedCount) {
        return {
          error: "This post changed in another editor. Reload before saving.",
        };
      }
    }
    return {
      id: key,
      version: version + 1,
      live: Boolean(live),
      unpublishedEdits: Boolean(live) && !sameArticle(live, article),
    };
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      return { error: "Another article already uses this URL." };
    }
    throw error;
  }
}

export type DeleteResult = { error: string } | { deleted: true };
// Built-in posts live in code, so deleting one stores a "deleted" marker that keeps
// it hidden and frees its URL. Posts created in the studio are removed outright.
export async function deleteArticle(
  id: string,
  version: number,
): Promise<DeleteResult> {
  const { posts } = await collections();
  const stale = {
    error: "This post changed in another editor. Reload before deleting.",
  };
  const marker = {
    deleted: true,
    live: null,
    live_slug: null,
    draft_slug: `deleted:${id}`,
  };
  const seed = seeds.find((seed) => seed.id === id);
  if (seed) {
    if (version === 0) {
      try {
        await posts.insertOne({
          _id: id,
          version: 1,
          draft: seed.article,
          position: 0,
          ...marker,
        });
      } catch (error) {
        if (error instanceof MongoServerError && error.code === 11000)
          return stale;
        throw error;
      }
      return { deleted: true };
    }
    const updated = await posts.updateOne(
      { _id: id, version, deleted: { $ne: true } },
      { $set: { ...marker, version: version + 1 } },
    );
    return updated.matchedCount ? { deleted: true } : stale;
  }
  const removed = await posts.deleteOne({ _id: id, version });
  return removed.deletedCount ? { deleted: true } : stale;
}
