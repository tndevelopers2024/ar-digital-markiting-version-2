import { z } from "@/lib/zod";

export const localImage =
  /^\/(?:images\/[a-zA-Z0-9_/-]+\.(?:webp|jpe?g|png|avif|gif)|media\/[a-f0-9-]{36})$/;
export const articleSchema = z.object({
  title: z.string().trim().min(1, "Add a title.").max(240),
  slug: z
    .string()
    .max(180)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and hyphens in the URL.",
    ),
  summary: z.string().max(3000),
  category: z.string().max(100),
  minutes: z.string().max(40),
  card: z.object({
    src: z.string().regex(localImage).or(z.literal("")),
    alt: z.string().max(500),
  }),
  heroSrc: z.string().regex(localImage).or(z.literal("")),
  body: z.string().max(300_000),
  seoTitle: z.string().max(240),
  seoDescription: z.string().max(1000),
});
export type Article = z.infer<typeof articleSchema>;
export type ArticleRecord = {
  id: string;
  version: number;
  draft: Article;
  live: Article | null;
};
export const blankArticle: Article = {
  title: "",
  slug: "",
  category: "",
  summary: "",
  minutes: "",
  card: { src: "", alt: "" },
  heroSrc: "",
  body: "",
  seoTitle: "",
  seoDescription: "",
};
// True when two versions of an article have the same content, whatever order
// their fields were stored in.
export function sameArticle(a: Article | null, b: Article | null) {
  if (!a || !b) return a === b;
  return (
    a.title === b.title &&
    a.slug === b.slug &&
    a.summary === b.summary &&
    a.category === b.category &&
    a.minutes === b.minutes &&
    a.card.src === b.card.src &&
    a.card.alt === b.card.alt &&
    a.heroSrc === b.heroSrc &&
    a.body === b.body &&
    a.seoTitle === b.seoTitle &&
    a.seoDescription === b.seoDescription
  );
}
