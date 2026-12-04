"use client";
import { ImageAdjustment } from "./ImageAdjustment";
import { useState } from "react";
type Media = { src: string; name: string };
export function MediaPicker({
  label,
  value,
  onChange,
  resetLabel = "Remove",
}: {
  label: string;
  value?: string;
  resetLabel?: string;
  onChange: (src: string) => void;
}) {
  const [items, setItems] = useState<Media[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [adjusting, setAdjusting] = useState(false);
  const [error, setError] = useState("");
  async function library() {
    if (items) {
      setItems(null);
      return;
    }
    setError("");
    try {
      const result = await fetch("/api/admin/media", { cache: "no-store" });
      if (!result.ok) throw Error("Sign in again to open the media library.");
      setItems(await result.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open library.");
    }
  }
  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      if (file.size > 5 * 1024 * 1024)
        throw Error("Choose an image under 5 MB.");
      const result = await fetch(
        "/api/admin/media?name=" + encodeURIComponent(file.name),
        { method: "POST", body: file },
      );
      const data = await result.json();
      if (!result.ok) throw Error(data.error);
      onChange(data.src);
      setItems(null);
      setAdjusting(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <fieldset className="cms-media">
      <legend>{label}</legend>
      {value && (
        <div className="cms-thumb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt={label} />
        </div>
      )}
      <div className="cms-tools">
        <label className="cms-upload">
          {busy ? "Uploading…" : "Upload image"}
          <input
            aria-label={`Upload ${label.toLowerCase()}`}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            disabled={busy}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void upload(file);
            }}
          />
        </label>
        <button type="button" onClick={library} aria-expanded={items !== null}>
          {items ? "Close library" : "Media library"}
        </button>
        {value && (
          <>
            <button type="button" onClick={() => setAdjusting(!adjusting)}>
              Edit image
            </button>
            <button type="button" onClick={() => onChange("")}>
              {resetLabel}
            </button>
          </>
        )}
      </div>
      {adjusting && value && (
        <ImageAdjustment
          src={value}
          apply={upload}
          cancel={() => setAdjusting(false)}
        />
      )}
      {items && (
        <div className="cms-media-list">
          {items.length ? (
            items.map((item) => (
              <button
                type="button"
                key={item.src}
                onClick={() => {
                  onChange(item.src);
                  setItems(null);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" src={item.src} />
                {item.name}
              </button>
            ))
          ) : (
            <p>No uploaded images yet.</p>
          )}
        </div>
      )}
      {error && <p role="alert">{error}</p>}
    </fieldset>
  );
}
