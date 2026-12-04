import "server-only";
import { cache } from "react";
import { randomUUID } from "node:crypto";
import { connection } from "next/server";
import { MongoServerError, type Filter } from "mongodb";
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
import { collections, type PostDoc } from "./db";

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

const seedIds = seeds.map((seed) => seed.id);
const newestFirst = { position: -1, _id: 1 } as const;

// One post for the editor or preview: built-in posts come from code until they are first saved.
export const articleRecord = cache(
  async (id: string): Promise<ArticleRecord | null> => {
    const { posts } = await collections();
    const row = await posts.findOne(
      { _id: id },
      { projection: { _id: 1, version: 1, draft: 1, live: 1, deleted: 1 } },
    );
    if (row)
      return row.deleted
        ? null
        : { id: row._id, version: row.version, draft: row.draft, live: row.live };
    const seed = seeds.find((seed) => seed.id === id);
    return seed
      ? { id: seed.id, version: 0, draft: seed.article, live: seed.article }
      : null;
  },
);

export type PostStatus = "published" | "draft";
export type StudioRow = {
  id: string;
  title: string;
  slug: string;
  status: "Published" | "Draft" | "Unpublished edits";
};
type StudioRowDoc = {
  _id: string;
  title: string;
  slug: string;
  live: boolean;
  edited: boolean;
  deleted?: boolean;
};
// The fields sameArticle compares, so the database can tell whether a published
// post has unpublished edits without sending the article text.
const articlePaths = [
  "title",
  "slug",
  "summary",
  "category",
  "minutes",
  "card.src",
  "card.alt",
  "heroSrc",
  "body",
  "seoTitle",
  "seoDescription",
];
const studioRowFields = {
  title: "$draft.title",
  slug: "$draft.slug",
  live: { $eq: [{ $type: "$live" }, "object"] },
  edited: {
    $or: articlePaths.map((path) => ({
      $ne: [`$draft.${path}`, `$live.${path}`],
    })),
  },
  deleted: 1,
};
function studioRow(row: StudioRowDoc): StudioRow {
  return {
    id: row._id,
    title: row.title,
    slug: row.slug,
    status: !row.live ? "Draft" : row.edited ? "Unpublished edits" : "Published",
  };
}
function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// One page of the studio's post list, newest first, with built-in posts at the end.
// Only titles, URLs and status leave the database.
export async function studioPosts({
  search,
  status,
  page,
  perPage,
}: {
  search: string;
  status: PostStatus | null;
  page: number;
  perPage: number;
}) {
  const { posts } = await collections();
  const pattern = search ? new RegExp(escapeRegExp(search), "i") : null;
  const own: Filter<PostDoc> = {
    _id: { $nin: seedIds },
    deleted: { $ne: true },
  };
  const matching: Filter<PostDoc> = {
    ...own,
    ...(pattern && {
      $or: [{ "draft.title": pattern }, { draft_slug: pattern }],
    }),
    ...(status && {
      live:
        status === "published"
          ? { $type: "object" }
          : { $not: { $type: "object" } },
    }),
  };
  const offset = (page - 1) * perPage;
  const [ownMatching, ownPublished, ownAll, ownRows, storedSeeds] =
    await Promise.all([
      posts.countDocuments(matching),
      posts.countDocuments({ ...own, live: { $type: "object" } }),
      posts.countDocuments(own),
      posts
        .aggregate<StudioRowDoc>([
          { $match: matching },
          { $sort: newestFirst },
          { $skip: offset },
          { $limit: perPage },
          { $project: studioRowFields },
        ])
        .toArray(),
      posts
        .aggregate<StudioRowDoc>([
          { $match: { _id: { $in: seedIds } } },
          { $project: studioRowFields },
        ])
        .toArray(),
    ]);
  const stored = new Map(storedSeeds.map((row) => [row._id, row]));
  const builtIn = seeds.flatMap(({ id, article }): StudioRow[] => {
    const row = stored.get(id);
    if (row?.deleted) return [];
    return [
      row
        ? studioRow(row)
        : { id, title: article.title, slug: article.slug, status: "Published" },
    ];
  });
  const builtInMatching = builtIn.filter(
    (row) =>
      (!pattern || pattern.test(row.title) || pattern.test(row.slug)) &&
      (!status || (status === "published") === (row.status !== "Draft")),
  );
  const builtInPublished = builtIn.filter((row) => row.status !== "Draft");
  const seedStart = Math.max(0, offset - ownMatching);
  return {
    rows: [
      ...ownRows.map(studioRow),
      ...builtInMatching.slice(seedStart, seedStart + perPage - ownRows.length),
    ],
    matching: ownMatching + builtInMatching.length,
    published: ownPublished + builtInPublished.length,
    drafts: ownAll - ownPublished + builtIn.length - builtInPublished.length,
  };
}

export type PublishedSummary = Pick<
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
const summaryFields = {
  _id: 1,
  "live.slug": 1,
  "live.title": 1,
  "live.summary": 1,
  "live.minutes": 1,
  "live.category": 1,
  "live.card": 1,
};

// Published posts for the website, newest first with built-in posts at the end.
// Pass offset and limit to fetch one page; total counts every published post.
export async function publishedArticleList({
  offset = 0,
  limit,
  exclude,
}: { offset?: number; limit?: number; exclude?: string } = {}): Promise<{
  posts: PublishedSummary[];
  total: number;
}> {
  await connection();
  const { posts } = await collections();
  const own: Filter<PostDoc> = {
    _id: { $nin: seedIds },
    live: { $type: "object" },
    ...(exclude && { live_slug: { $ne: exclude } }),
  };
  const page = posts
    .find(own, { projection: summaryFields })
    .sort(newestFirst)
    .skip(offset);
  if (limit !== undefined) page.limit(limit);
  const [ownTotal, ownPosts, storedSeeds] = await Promise.all([
    posts.countDocuments(own),
    limit === 0 ? [] : page.toArray(),
    posts
      .find({ _id: { $in: seedIds } }, { projection: summaryFields })
      .toArray(),
  ]);
  const overrides = new Map(storedSeeds.map((row) => [row._id, row.live]));
  const builtIn = seeds.flatMap((seed) => {
    const post = overrides.has(seed.id)
      ? overrides.get(seed.id)
      : seed.article;
    return post && post.slug !== exclude ? [summary(seed.id, post)] : [];
  });
  const seedStart = Math.max(0, offset - ownTotal);
  const seedEnd =
    limit === undefined ? undefined : seedStart + limit - ownPosts.length;
  return {
    posts: [
      ...ownPosts.flatMap((row) => (row.live ? [summary(row._id, row.live)] : [])),
      ...builtIn.slice(seedStart, seedEnd),
    ],
    total: ownTotal + builtIn.length,
  };
}

// Every published post (for the sitemap).
export const publishedArticles = cache(
  async (): Promise<PublishedSummary[]> =>
    (await publishedArticleList()).posts,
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
