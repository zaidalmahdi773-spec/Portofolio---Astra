"use client";

import { useState } from "react";

/** Comma/newline tag chips bound to a hidden input (newline-joined). */
export function TagsField({
  name,
  initial,
  label,
  placeholder,
}: {
  name: string;
  initial?: string[];
  label: string;
  placeholder?: string;
}) {
  const [tags, setTags] = useState<string[]>(initial ?? []);
  const [draft, setDraft] = useState("");

  function commit(raw: string) {
    const parts = raw
      .split(/[\n,]/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    setTags((t) => Array.from(new Set([...t, ...parts])).slice(0, 40));
    setDraft("");
  }

  return (
    <div>
      <span className="label">{label}</span>
      <input type="hidden" name={name} value={tags.join("\n")} readOnly />
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-ink-950/60 p-2">
        {tags.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 rounded-md bg-ink-800 px-2 py-1 text-xs text-fog-300"
          >
            {t}
            <button
              type="button"
              onClick={() => setTags((arr) => arr.filter((x) => x !== t))}
              className="text-fog-600 hover:text-red-400"
              aria-label={`Remove ${t}`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              commit(draft);
            } else if (e.key === "Backspace" && !draft && tags.length) {
              setTags((arr) => arr.slice(0, -1));
            }
          }}
          onBlur={() => commit(draft)}
          placeholder={placeholder ?? "Type and press Enter"}
          className="min-w-28 flex-1 bg-transparent px-1 py-1 text-xs text-fog-100 outline-none placeholder:text-fog-600 focus-ring"
        />
      </div>
    </div>
  );
}
