"use client";
import { useState } from "react";

export type MediaItem = {
  id: string;
  src: string;
  name: string;
};

export function MediaManager({ initial }: { initial: MediaItem[] }) {
  const [items, setItems] = useState<MediaItem[]>(initial);
  const [busy, setBusy] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Uploads each file in turn; a file that fails is reported and the rest still upload.
  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    const problems: string[] = [];
    for (const file of Array.from(files)) {
      try {
        if (file.size > 5 * 1024 * 1024) {
          throw Error(`“${file.name}” is over 5 MB.`);
        }
        const response = await fetch(
          "/api/admin/media?name=" + encodeURIComponent(file.name),
          { method: "POST", body: file },
        );
        const data = await response.json().catch(() => ({}));
        if (!response.ok)
          throw Error(`“${file.name}”: ${data.error || "Upload failed."}`);
        const id = String(data.src).replace("/media/", "");
        setItems((current) => [{ id, src: data.src, name: data.name }, ...current]);
      } catch (err) {
        problems.push(
          err instanceof Error ? err.message : `“${file.name}”: Upload failed.`,
        );
      }
    }
    if (problems.length)
      setError(`Not uploaded: ${problems.join(" ")}`);
    setBusy(false);
  }

  async function remove(id: string) {
    setError("");
    setConfirmId(null);
    try {
      const response = await fetch(
        "/api/admin/media?id=" + encodeURIComponent(id),
        { method: "DELETE" },
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw Error(data.error || "Could not delete image.");
      setItems((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete image.");
    }
  }

  async function copy(item: MediaItem) {
    try {
      await navigator.clipboard.writeText(item.src);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === item.id ? null : current));
      }, 1800);
    } catch {
      setError("Could not copy link. Copy manually: " + item.src);
    }
  }

  return (
    <>
      <div className="cms-titlebar">
        <div>
          <h1>Media library</h1>
          <p className="cms-subtitle">
            Upload, copy, and manage WebP images used across blog posts.
          </p>
        </div>
        <label className="cms-primary cms-upload">
          {busy ? "Uploading…" : "Upload images"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            disabled={busy}
            onChange={(event) => {
              const files = event.target.files;
              void upload(files);
              event.target.value = "";
            }}
          />
        </label>
      </div>
      {error && (
        <p role="alert" className="cms-banner-alert">
          {error}
        </p>
      )}
      {items.length ? (
        <div className="cms-media-grid">
          {items.map((item) => (
            <article key={item.id} className="cms-media-card">
              <div className="cms-media-preview">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt={item.name} />
              </div>
              <div className="cms-media-meta">
                <strong>{item.name}</strong>
                <code>{item.src}</code>
                {confirmId === item.id ? (
                  <div
                    className="cms-delete-confirm"
                    role="group"
                    aria-labelledby={`delete-${item.id}`}
                  >
                    <p id={`delete-${item.id}`}>
                      Delete this image? This can&apos;t be undone.
                    </p>
                    <div className="cms-actions">
                      <button
                        type="button"
                        className="cms-danger-strong"
                        onClick={() => void remove(item.id)}
                      >
                        Yes, delete image
                      </button>
                      <button
                        type="button"
                        autoFocus
                        onClick={() => setConfirmId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="cms-actions">
                    <button type="button" onClick={() => void copy(item)}>
                      {copiedId === item.id ? "Copied" : "Copy path"}
                    </button>
                    <button
                      type="button"
                      className="cms-danger"
                      onClick={() => {
                        setError("");
                        setConfirmId(item.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cms-empty">
          <h2>No uploaded media yet</h2>
          <p>
            Upload JPEG, PNG, WebP, or AVIF images (up to 5 MB) to reuse across
            articles.
          </p>
        </div>
      )}
    </>
  );
}
