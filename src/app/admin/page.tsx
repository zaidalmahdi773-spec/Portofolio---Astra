import Link from "next/link";
import { getMessages, getStats } from "@/lib/content";

export default async function AdminOverview() {
  const [stats, messages] = await Promise.all([getStats(), getMessages()]);
  const unread = messages.filter((m) => !m.read).length;

  const cards = [
    { label: "Projects", value: stats.projects, sub: `${stats.publishedProjects} published`, href: "/admin/projects" },
    { label: "Achievements", value: stats.achievements, sub: "track record", href: "/admin/achievements" },
    { label: "Messages", value: messages.length, sub: `${unread} unread`, href: "/admin/messages" },
  ];

  return (
    <section>
      <h1 className="font-display text-2xl font-bold text-fog-100">Overview</h1>
      <p className="mt-1 text-sm text-fog-500">Everything your visitors see is managed here.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="group rounded-2xl border border-line bg-ink-900/60 p-5 transition-colors hover:border-line-strong focus-ring"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-fog-600">{c.label}</p>
            <p className="mt-2 font-display text-4xl font-bold text-fog-100">{c.value}</p>
            <p className="mt-1 text-xs text-beam/80">{c.sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-ink-900/60 p-6">
        <h2 className="font-display text-lg font-semibold text-fog-100">Quick start checklist</h2>
        <ol className="mt-4 list-inside list-decimal space-y-2 text-sm text-fog-400">
          <li>Set your <Link href="/admin/settings" className="text-beam hover:underline">profile & settings</Link> — name, bio, skills, socials.</li>
          <li>Publish your first <Link href="/admin/projects" className="text-beam hover:underline">project</Link> — upload a cover image and mention the tech stack.</li>
          <li>Add <Link href="/admin/achievements" className="text-beam hover:underline">achievements</Link> — degrees, certificates, awards with proof images.</li>
          <li>Check the <Link href="/ar" className="text-beam hover:underline">public site</Link> (Arabic) and the <Link href="/en" className="text-beam hover:underline">English version</Link>.</li>
        </ol>
        <p className="mt-4 text-xs text-fog-600">
          Content ships with identifiable sample data — replace it with your real work through these pages.
        </p>
      </div>
    </section>
  );
}
