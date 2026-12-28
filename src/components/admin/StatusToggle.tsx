"use client";

import { useState, useTransition } from "react";

export type SimpleAction = (value: boolean) => Promise<void>;

/** Optimistic publish/featured switch for admin list rows. */
export default function StatusToggle({
  label,
  initial,
  action,
  accent = "beam",
}: {
  label: string;
  initial: boolean;
  action: SimpleAction;
  accent?: "beam" | "emerald";
}) {
  const [on, setOn] = useState(initial);
  const [pending, start] = useTransition();

  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        disabled={pending}
        onClick={() =>
          start(async () => {
            const next = !on;
            setOn(next);
            try {
              await action(next);
            } catch {
              setOn(on);
            }
          })
        }
        className={`relative h-5 w-10 rounded-full border transition-colors duration-200 ${
          on
            ? accent === "beam"
              ? "border-beam/60 bg-beam/20"
              : "border-emerald-400/60 bg-emerald-400/20"
            : "border-line bg-ink-800"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full transition-all duration-200 ${
            on ? "left-auto right-0.5 bg-beam" : "left-0.5 bg-fog-600"
          }`}
        />
      </button>
      <span className={`text-xs ${on ? "text-fog-200" : "text-fog-600"}`}>{label}</span>
    </div>
  );
}
