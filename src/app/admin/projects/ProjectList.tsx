"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import StatusToggle from "@/components/admin/StatusToggle";
import ConfirmButton from "@/components/admin/ConfirmButton";

export default function ProjectList({
  projects,
  onToggle,
  onDelete,
  onMove,
}: {
  projects: Project[];
  onToggle: (id: string, field: "published" | "featured", value: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onMove: (id: string, dir: "-1" | "1") => Promise<void>;
}) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(s) ||
        p.slug.toLowerCase().includes(s) ||
        p.category.toLowerCase().includes(s),
    );
  }, [projects, q]);

  return (
    <div className="mt-6">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by title, slug or category…"
        className="field mb-4"
        type="search"
      />

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line px-6 py-12 text-center text-sm text-fog-500">
          {projects.length === 0 ? "No projects yet — create your first one." : "No matches."}
        </p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((p) => (
            <li
              key={p.id}
              className="rounded-xl border border-line bg-ink-900/60 p-4 transition-colors hover:border-line-strong"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${p.published ? "bg-emerald-400" : "bg-fog-600"}`}
                      aria-hidden
                    />
                    <p className="truncate font-semibold text-fog-100">{p.title}</p>
                    {p.featured && (
                      <span className="rounded-full border border-beam/40 bg-beam/10 px-2 py-0.5 text-[10px] font-bold text-beam">
                        FEATURED
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate font-mono text-xs text-fog-600">{p.slug}</p>
                  <p className="mt-1 text-xs text-fog-500">
                    {[p.category, p.projectDate].filter(Boolean).join(" · ") || "no category"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-col gap-2">
                    <StatusToggle
                      label="Published"
                      initial={p.published}
                      action={(v) => onToggle(p.id, "published", v)}
                    />
                    <StatusToggle
                      label="Featured"
                      initial={p.featured}
                      accent="emerald"
                      action={(v) => onToggle(p.id, "featured", v)}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => onMove(p.id, "-1")}
                      className="rounded-md border border-line px-2 py-0.5 text-xs text-fog-500 hover:text-fog-100"
                      aria-label={`Move ${p.title} up`}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => onMove(p.id, "1")}
                      className="rounded-md border border-line px-2 py-0.5 text-xs text-fog-500 hover:text-fog-100"
                      aria-label={`Move ${p.title} down`}
                    >
                      ↓
                    </button>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/admin/projects/${p.id}`}
                      className="rounded-lg border border-line px-3.5 py-2 text-center text-xs font-semibold text-fog-300 transition-colors hover:border-beam/50 hover:text-beam"
                    >
                      Edit
                    </Link>
                    <ConfirmButton confirmMessage={`Delete "${p.title}"? This cannot be undone.`}>
                      <form
                        action={onDelete.bind(null, p.id)}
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
