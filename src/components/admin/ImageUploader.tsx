"use client";

import { useRef, useState } from "react";

const MAX_MB = 8;

/**
 * Single image upload bound to a named hidden input (the R2 file key).
 * Shows upload progress, preview, and clear/replace actions.
 */
export default function ImageUploader({
  name,
  initialKey,
  folder,
  label,
  hint,
}: {
  name: string;
  initialKey?: string | null;
  folder: "projects" | "achievements" | "profile";
  label: string;
  hint?: string;
}) {
  const [key, setKey] = useState(initialKey ?? "");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function pick(file: File | null) {
    if (!file) return;
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Image must be under ${MAX_MB} MB`);
      return;
    }
    setError("");
    setBusy(true);
    setProgress(0);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      setBusy(false);
      try {
        const res = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300 && res.ok) {
          setKey(res.key);
        } else {
          setError(res.error === "BAD_TYPE" ? "Unsupported file type" : "Upload failed");
        }
      } catch {
        setError("Upload failed");
      }
    };
    xhr.onerror = () => {
      setBusy(false);
      setError("Upload failed — check your connection");
    };
    xhr.send(fd);
  }

  return (
    <div>
      <span className="label">{label}</span>
      <input type="hidden" name={name} value={key} readOnly data-uploaded="true" />
      <div className="flex items-start gap-3">
        {key ? (
          <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/api/files/${key}`}
              alt=""
              className="h-full w-full object-cover"
              onError={(e) => ((e.currentTarget.style.display = "none"))}
            />
          </div>
        ) : (
          <div className="flex h-24 w-32 shrink-0 items-center justify-center rounded-lg border border-dashed border-line text-fog-600">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="9" cy="9" r="2" />
              <path d="m3 17 5-4 4 3 4-5 5 6" />
            </svg>
          </div>
        )}
        <div className="flex-1 space-y-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
              className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-fog-300 transition-colors hover:border-beam/50 hover:text-beam disabled:opacity-50"
            >
              {busy ? `Uploading ${progress}%…` : key ? "Replace image" : "Choose image"}
            </button>
            {key && !busy && (
              <button
                type="button"
                onClick={() => setKey("")}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-fog-500 hover:text-red-400"
              >
                Clear
              </button>
            )}
          </div>
          <p className="text-[11px] text-fog-600">
            {hint ?? `PNG, JPG, WebP, AVIF, SVG or PDF · max ${MAX_MB} MB`}
          </p>
          {error && <p className="text-[11px] text-red-400">{error}</p>}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/svg+xml,application/pdf"
        hidden
        onChange={(e) => pick(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}
