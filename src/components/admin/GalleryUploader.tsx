"use client";

import { useState } from "react";
import { useRef } from "react";

/** Multi-image uploader producing a newline-joined hidden input (keys). */
export default function GalleryUploader({
  name,
  initialKeys,
  folder = "projects",
  label,
}: {
  name: string;
  initialKeys?: string[];
  folder?: "projects" | "achievements" | "profile";
  label: string;
}) {
  const [keys, setKeys] = useState<string[]>(initialKeys ?? []);
  const [busy, setBusy] = useState(false);  const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  function pick(file: File | null) {
    if (!file) return;
    setErr("");
    setBusy(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    fetch("/api/upload", { method: "POST", body: fd })
      .then(async (r): Promise<void> => {
        const j = (await r.json()) as { ok?: boolean; key?: string; error?: string };
        if (!r.ok || !j.ok || !j.key) throw new Error(j.error ?? "fail");
        setKeys((k) => [...k, j.key as string].slice(0, 12));
      })
      .catch(() => setErr("Upload failed or unsupported type"))
      .finally(() => setBusy(false));
  }

  return (
    <div>
      <span className="label">{label}</span>
      <input type="hidden" name={name} value={keys.join("\n")} readOnly />
      <div className="flex flex-wrap gap-2">
        {keys.map((k, i) => (
          <div key={k} className="group relative h-16 w-24 overflow-hidden rounded-lg border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/files/${k}`} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => setKeys((arr) => arr.filter((_, j) => j !== i))}
              className="absolute top-1 end-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink-950/80 text-xs text-red-400 opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Remove"
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          disabled={busy}
          onClick={() => ref.current?.click()}
          className="flex h-16 w-24 items-center justify-center rounded-lg border border-dashed border-line text-fog-600 transition-colors hover:border-beam/50 hover:text-beam disabled:opacity-50"
        >
          {busy ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-beam border-t-transparent" /> : "+"}
        </button>
      </div>
      <p className="mt-2 text-[11px] text-fog-600">{err || (keys.length >= 12 ? "Maximum 12 images" : "Up to 12 images · max 8 MB each")}</p>
      <input
        ref={ref}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
        hidden
        onChange={(e) => pick(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}
