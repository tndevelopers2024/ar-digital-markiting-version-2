"use client";
import { useEffect, useRef, useState } from "react";

export function ImageAdjustment({
  src,
  apply,
  cancel,
}: {
  src: string;
  apply: (file: File) => Promise<void>;
  cancel: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ratio, setRatio] = useState("original");
  const [turns, setTurns] = useState(0);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    const source = new Image();
    source.onload = () => {
      const output = canvas.current;
      if (!current || !output) return;
      const width = turns % 2 ? source.naturalHeight : source.naturalWidth;
      const height = turns % 2 ? source.naturalWidth : source.naturalHeight;
      const aspect = ratio === "original" ? width / height : Number(ratio);
      const cropWidth = Math.min(width, height * aspect);
      output.width = Math.max(1, Math.round(cropWidth));
      output.height = Math.max(1, Math.round(cropWidth / aspect));
      const context = output.getContext("2d");
      if (!context) {
        setError("Could not open the image.");
        return;
      }
      context.translate(output.width / 2, output.height / 2);
      context.rotate((turns * Math.PI) / 2);
      context.drawImage(
        source,
        -source.naturalWidth / 2,
        -source.naturalHeight / 2,
      );
      setError("");
      setReady(true);
    };
    source.onerror = () => {
      if (current) setError("Could not open the image.");
    };
    source.src = src;
    return () => {
      current = false;
    };
  }, [src, turns, ratio]);

  async function save() {
    const output = canvas.current;
    if (!output) return;
    setBusy(true);
    setError("");
    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        output.toBlob(resolve, "image/webp", 0.86),
      );
      if (!blob) throw Error();
      await apply(
        new File([blob], "Edited image.webp", { type: "image/webp" }),
      );
    } catch {
      setError("Could not save this image. Try a smaller image.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cms-adjust">
      <label>
        Crop shape
        <select
          value={ratio}
          onChange={(event) => {
            setReady(false);
            setRatio(event.target.value);
          }}
        >
          <option value="original">Original proportions</option>
          <option value="1">Square</option>
          <option value={16 / 9}>Landscape (16∶9)</option>
          <option value={4 / 5}>Portrait (4∶5)</option>
        </select>
      </label>
      <canvas ref={canvas} role="img" aria-label="Crop preview" />
      <div className="cms-tools">
        <button
          type="button"
          onClick={() => {
            setReady(false);
            setTurns((value) => (value + 1) % 4);
          }}
        >
          Rotate 90°
        </button>
        <span>{turns * 90}°</span>
      </div>
      <div className="cms-tools">
        <button type="button" disabled={busy || !ready} onClick={save}>
          {busy ? "Saving…" : "Save image copy"}
        </button>
        <button type="button" onClick={cancel}>
          Cancel
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
