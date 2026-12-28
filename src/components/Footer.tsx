import Link from "next/link";
import type { ReactNode } from "react";

export default function Footer({
  name,
  madeWith,
  allRights,
  year,
  socials,
  backTop,
}: {
  name: string;
  madeWith: string;
  allRights: string;
  year: string;
  socials: { label: string; url: string }[];
  backTop: string;
}) {
  return (
    <footer className="border-t border-line bg-ink-950/60 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row md:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-beam-deep to-violet text-sm font-bold text-ink-950">
            {name.slice(0, 2)}
          </span>
          <div className="text-sm">
            <p className="font-semibold text-fog-100">{name}</p>
            <p className="text-fog-600">
              {madeWith} · {year} · {allRights}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-fog-500">
          {socials.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-beam focus-ring"
            >
              {s.label}
            </a>
          ))}
          <a href="#top" className="rounded-full border border-line px-4 py-1.5 text-xs text-fog-400 transition-colors hover:border-beam/50 hover:text-beam focus-ring">
            {backTop}
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-6 md:px-8">
        <Link href="/admin" className="text-[11px] text-fog-600/70 hover:text-fog-400 transition-colors">
          admin
        </Link>
      </div>
    </footer>
  );
}
