"use client";

import { useState } from "react";
import type { Message } from "@/lib/types";
import ConfirmButton from "@/components/admin/ConfirmButton";

export default function MessageList({
  messages,
  onRead,
  onDelete,
}: {
  messages: Message[];
  onRead: (id: number) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}) {
  const [readIds, setReadIds] = useState<Set<number>>(
    new Set(messages.filter((m) => m.read).map((m) => m.id)),
  );

  if (messages.length === 0) {
    return (
      <p className="mt-6 rounded-xl border border-dashed border-line px-6 py-12 text-center text-sm text-fog-500">
        No messages yet.
      </p>
    );
  }

  return (
    <ul className="mt-6 space-y-3">
      {messages.map((m) => {
        const read = readIds.has(m.id);
        return (
          <li
            key={m.id}
            className={`rounded-xl border p-4 transition-colors ${
              read ? "border-line bg-ink-900/40" : "border-beam/30 bg-beam/5"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-semibold text-fog-100">
                  {m.name}
                  {!read && (
                    <span className="rounded-full bg-beam/15 px-2 py-0.5 text-[10px] font-bold text-beam">
                      NEW
                    </span>
                  )}
                </p>
                <a href={`mailto:${m.email}`} dir="ltr" className="text-xs text-beam hover:underline">
                  {m.email}
                </a>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-fog-400">{m.message}</p>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-fog-600">
                  {m.createdAt.replace("T", " ").slice(0, 16)}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {!read && (
                  <button
                    type="button"
                    onClick={async () => {
                      setReadIds((set) => new Set(set).add(m.id));
                      await onRead(m.id);
                    }}
className="rounded-lg border border-line px-3.5 py-2 text-xs font-semibold text-fog-300 hover:border-beam/50 hover:text-beam"
                  >
                    Mark read
                  </button>
                )}
                <ConfirmButton confirmMessage="Delete this message?">
                  <form
                    action={onDelete.bind(null, m.id)}
                    className="[&>button]:w-full [&>button]:rounded-lg [&>button]:border [&>button]:border-red-400/30 [&>button]:bg-red-400/10 [&>button]:px-3.5 [&>button]:py-2 [&>button]:text-xs [&>button]:font-semibold [&>button]:text-red-400 [&>button]:hover:bg-red-400/20"
                  >
                    <button type="submit">Delete</button>
                  </form>
                </ConfirmButton>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
