"use client";
import dynamic from "next/dynamic";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  blankArticle,
  sameArticle,
  type Article,
  type ArticleRecord,
} from "@/lib/cms/article";
import { deletePost, savePost } from "@/app/admin/actions";
import { MediaPicker } from "./MediaPicker";
import { useLeaveWarning } from "./useLeaveWarning";
const RichEditor = dynamic(
  () => import("./RichEditor").then((module) => module.RichEditor),
  { ssr: false, loading: () => <p>Opening editor…</p> },
);

export function PostEditor({ record }: { record: ArticleRecord | null }) {
  const router = useRouter();
  const [data, setData] = useState(record?.draft ?? blankArticle);
  const [customSlug, setCustomSlug] = useState(Boolean(record));
  const [version, setVersion] = useState(record?.version ?? 0);
  const [id, setId] = useState(record?.id ?? null);
  const [live, setLive] = useState(Boolean(record?.live));
  const [unpublishedEdits, setUnpublishedEdits] = useState(
    Boolean(record?.live) && !sameArticle(record?.live ?? null, record?.draft ?? null),
  );
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");
  // Unpublish and delete both ask first; only one question shows at a time.
  const [confirm, setConfirm] = useState<null | "delete" | "unpublish">(null);
  const [pending, start] = useTransition();
  useLeaveWarning(dirty);
  function update(patch: Partial<Article>) {
    setData((current) => ({ ...current, ...patch }));
    setDirty(true);
    setNotice("");
  }
  function save(mode: "publish" | "draft" | "unpublish", preview = false) {
    setConfirm(null);
    start(async () => {
      const result = await savePost(id, version, data, mode);
      if (!("id" in result)) {
        setNotice(result.error ?? "Could not save.");
        return;
      }
      setId(result.id);
      setVersion(result.version);
      setLive(result.live);
      setUnpublishedEdits(result.unpublishedEdits);
      setDirty(false);
      setNotice(
        mode === "publish"
          ? "Post published."
          : mode === "unpublish"
            ? "Post unpublished."
            : "Draft saved.",
      );
      if (preview) router.push(`/admin/blogs/${result.id}/preview`);
      else if (!id) router.replace(`/admin/blogs/${result.id}`);
    });
  }
  function remove() {
    if (!id) return;
    start(async () => {
      const result = await deletePost(id, version);
      if ("error" in result) {
        setConfirm(null);
        setNotice(result.error);
        return;
      }
      setDirty(false);
      router.replace("/admin?deleted=1");
    });
  }
  return (
    <div className="cms-shell">
      <Link href="/admin" className="cms-back">
        <span aria-hidden="true">←</span> All posts
      </Link>
      <div className="cms-titlebar">
        <div>
          <h1>{record ? "Edit post" : "Create post"}</h1>
          <p className="cms-subtitle">
            Write and format your article, then preview or publish it live.
          </p>
        </div>
        <span>
          {dirty
            ? "Unsaved changes"
            : !live
              ? "Draft"
              : unpublishedEdits
                ? "Unpublished edits"
                : "Published"}
        </span>
      </div>
      <fieldset className="cms-editor" disabled={pending} inert={pending}>
        <div className="cms-paper">
          <label>
            Post title
            <input
              className="cms-title-input"
              value={data.title}
              onChange={(e) => {
                const title = e.target.value;
                update({
                  title,
                  ...(!customSlug && {
                    slug: title
                      .normalize("NFKD")
                      .replace(/[\u0300-\u036f]/g, "")
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, ""),
                  }),
                });
              }}
            />
          </label>
          <label>
            Summary
            <textarea
              rows={3}
              value={data.summary}
              onChange={(e) => update({ summary: e.target.value })}
            />
          </label>
          <h2>Article body</h2>
          <RichEditor
            initial={record?.draft.body ?? ""}
            onEdit={(body) => update({ body })}
          />
        </div>
        <aside className="cms-side">
          <section>
            <h2>Publication</h2>
            <div className="cms-actions cms-actions-pub">
              <button
                className="cms-primary"
                type="button"
                onClick={() => save("publish")}
              >
                {live ? "Publish changes" : "Publish post"}
              </button>
              <button type="button" onClick={() => save("draft")}>
                Save draft
              </button>
              <button type="button" onClick={() => save("draft", true)}>
                Save &amp; preview
              </button>
              {live && !confirm && (
                <button
                  type="button"
                  className="cms-full cms-danger"
                  onClick={() => {
                    setNotice("");
                    setConfirm("unpublish");
                  }}
                >
                  Unpublish
                </button>
              )}
              {id && !confirm && (
                <button
                  type="button"
                  className="cms-full cms-danger cms-delete"
                  onClick={() => {
                    setNotice("");
                    setConfirm("delete");
                  }}
                >
                  Delete post
                </button>
              )}
            </div>
            {live && confirm === "unpublish" && (
              <div
                className="cms-delete-confirm"
                role="group"
                aria-labelledby="cms-unpublish-question"
              >
                <p id="cms-unpublish-question">
                  Take this post off the website? It stays saved here as a
                  draft, and you can publish it again later.
                </p>
                <div className="cms-actions">
                  <button
                    type="button"
                    className="cms-danger-strong"
                    onClick={() => save("unpublish")}
                  >
                    Yes, unpublish
                  </button>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setConfirm(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            {id && confirm === "delete" && (
              <div
                className="cms-delete-confirm"
                role="group"
                aria-labelledby="cms-delete-question"
              >
                <p id="cms-delete-question">
                  Delete this post permanently?
                  {live && " It will be removed from the website."} This
                  can&apos;t be undone.
                </p>
                <div className="cms-actions">
                  <button
                    type="button"
                    className="cms-danger-strong"
                    onClick={remove}
                  >
                    Yes, delete post
                  </button>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setConfirm(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            <p role="status" aria-live="polite">
              {pending ? "Working…" : notice}
            </p>
          </section>
          <section>
            <h2>Post details</h2>
            <label>
              URL slug
              <input
                spellCheck={false}
                autoComplete="off"
                value={data.slug}
                onChange={(e) => {
                  setCustomSlug(true);
                  update({ slug: e.target.value });
                }}
              />
            </label>
            <label>
              Category
              <input
                value={data.category}
                onChange={(e) => update({ category: e.target.value })}
              />
            </label>
            <label>
              Reading time
              <input
                placeholder="3 min read"
                value={data.minutes}
                onChange={(e) => update({ minutes: e.target.value })}
              />
            </label>
          </section>
          <section>
            <MediaPicker
              label="Featured image"
              value={data.card.src}
              onChange={(src) => update({ card: { ...data.card, src } })}
            />
            <label>
              Featured image description
              <input
                value={data.card.alt}
                onChange={(e) =>
                  update({ card: { ...data.card, alt: e.target.value } })
                }
              />
            </label>
            <MediaPicker
              label="Header image"
              value={data.heroSrc}
              onChange={(heroSrc) => update({ heroSrc })}
            />
          </section>
          <section>
            <h2>Search appearance</h2>
            <label>
              SEO title
              <input
                value={data.seoTitle}
                placeholder={data.title}
                onChange={(e) => update({ seoTitle: e.target.value })}
              />
            </label>
            <label>
              Meta description
              <textarea
                value={data.seoDescription}
                placeholder={data.summary}
                onChange={(e) => update({ seoDescription: e.target.value })}
              />
            </label>
          </section>
        </aside>
      </fieldset>
    </div>
  );
}
