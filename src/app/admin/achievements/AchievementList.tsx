"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Achievement } from "@/lib/types";
import StatusToggle from "@/components/admin/StatusToggle";
import ConfirmButton from "@/components/admin/ConfirmButton";

export default function AchievementList({
  items,
  onToggle,
  onDelete,
}: {
  items: Achievement[];
  onToggle: (id: string, value: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter(
      (a) =>
        a.title.toLowerCase().includes(s) ||
        a.organization.toLowerCase().includes(s) ||
        a.date.toLowerCase().includes(s),
    );
  }, [items, q]);

  return (
    <div className="mt-6">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by title, organization or date…"
        type="search"
        className="field mb-4"
      />
      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line px-6 py-12 text-center text-sm text-fog-500">
          {items.length === 0 ? "No achievements yet — add your first one." : "No matches."}
        </p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((a) => (
            <li
              key={a.id}
              className="rounded-xl border border-line bg-ink-900/60 p-4 transition-colors hover:border-line-strong"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${a.published ? "bg-emerald-400" : "bg-fog-600"}`}
                      aria-hidden
                    />
                    <p className="truncate font-semibold text-fog-100">{a.title}</p>
                  </div>
                  <p className="mt-1 text-xs text-fog-500">
                    {[a.organization, a.date].filter(Boolean).join(" · ") || "no details"}
                  </p>
                  {a.certificateImage && (
                    <p className="mt-1 text-[10px] uppercase tracking-widest text-beam/70">certificate attached</p>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <StatusToggle
                    label="Published"
                    initial={a.published}
                    action={(v) => onToggle(a.id, v)}
                  />
                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/admin/achievements/${a.id}`}
                      className="rounded-lg border border-line px-3.5 py-2 text-center text-xs font-semibold text-fog-300 transition-colors hover:border-beam/50 hover:text-beam"
                    >
                      Edit
                    </Link>
                    <ConfirmButton confirmMessage={`Delete "${a.title}"? This cannot be undone.`}>
                      <form
                        action={onDelete.bind(null, a.id)}
                        className="[&>button]:w-full [&>button]:rounded-lg [&>button]:border [&>button]:border-red-400/30 [&>button]:bg-red-400/10 [&>button]:px-3.5 [&>button]:py-2 [&>button]:text-center [&>button]:text-xs [&>button]:font-semibold [&>button]:text-red-400 [&>button]:transition-colors [&>button]:hover:bg-red-400/20"
                      >
                        <button type="submit">Delete</button>
                      </form>
                    </ConfirmButton>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
