import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { t } from "@/lib/i18n";
import { getPublishedProjects, getProjectBySlug, getSettings } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import GradientCover from "@/components/GradientCover";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (lang !== "ar" && lang !== "en") return {};
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "404" };
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang: rawLang, slug } = await params;
  const lang = rawLang === "en" ? "en" : "ar";
  const d = t(lang);

  const [project, settings, all] = await Promise.all([
    getProjectBySlug(slug),
    getSettings(),
    getPublishedProjects(),
  ]);
  if (!project) notFound();

  const technologies = project.technologies;
  const backHref = `/${lang}`;
  const nextProjects = all.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <article className="page-fade relative z-10">
      {/* masthead */}
      <header className="relative overflow-hidden pt-32 pb-14 md:pt-40">
        <div className="pointer-events-none absolute inset-0 grid-overlay opacity-60" aria-hidden />
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <Link
              href={`${backHref}#work`}
              className="inline-flex items-center gap-2 text-sm text-fog-500 transition-colors hover:text-beam focus-ring"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" className="rtl:flip">
                <path d="M9 2 3 7l6 5" />
              </svg>
              {d.work.backToWork}
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em]">
              {project.category && <span className="text-beam">{project.category}</span>}
              {project.projectDate && (
                <>
                  <span className="text-fog-600">·</span>
                  <span className="text-fog-600">{project.projectDate}</span>
                </>
              )}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <h1 className="display mt-3 max-w-4xl text-4xl font-semibold text-fog-100 md:text-6xl">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fog-500">
              {project.shortDescription}
            </p>
          </Reveal>
          {(project.liveUrl || project.sourceUrl) && (
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" className="group relative overflow-hidden rounded-full bg-beam px-6 py-3 text-sm font-bold text-ink-950 focus-ring">
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12 12 1M4 1h8v8" /></svg>
                      {d.work.liveDemo}
                    </span>
                  </a>
                )}
                {project.sourceUrl && (
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer noopener" className="rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-fog-100 transition-colors hover:border-beam/60 hover:text-beam focus-ring">
                    {d.work.sourceCode}
                  </a>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </header>

      {/* cover */}
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-line shadow-card">
            {project.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/api/files/${project.coverImage}`} alt={project.title} className="aspect-[21/9] w-full object-cover" />
            ) : (
              <GradientCover seed={project.slug} className="aspect-[21/9] w-full" />
            )}
          </div>
        </Reveal>
      </div>

      {/* body */}
      <div className="mx-auto mt-16 grid max-w-5xl gap-12 px-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:px-8">
        <Reveal>
          <section>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-fog-600">
              {d.work.about}
            </h2>
            <div className="mt-5 space-y-5">
              {project.fullDescription.split("\n\n").map((para, i) => (
                <p key={i} className="leading-loose text-fog-300">
                  {para}
                </p>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="space-y-6">
            {technologies.length > 0 && (
              <div className="rounded-2xl border border-line bg-ink-900/50 p-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-fog-600">
                  {d.work.technologies}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span key={tech} className="rounded-lg border border-line bg-ink-850 px-3 py-1.5 text-xs text-fog-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="rounded-2xl border border-line bg-ink-900/50 p-5">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-fog-600">
                {d.work.date}
              </h2>
              <p className="mt-3 text-sm text-fog-300">{project.projectDate || "—"}</p>
            </div>
          </aside>
        </Reveal>
      </div>

      {/* gallery */}
      {project.gallery.length > 0 && (
        <div className="mx-auto mt-16 max-w-5xl px-5 md:px-8">
          <Reveal>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-fog-600">
              {d.work.gallery}
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.gallery.map((g, i) => (
              <Reveal key={g + i} delay={i * 0.06}>
                <div className="overflow-hidden rounded-xl border border-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/api/files/${g}`} alt={`${project.title} — ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* next projects */}
      {nextProjects.length > 0 && (
        <div className="mx-auto mt-20 max-w-5xl px-5 pb-24 md:px-8">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {nextProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/${lang}/work/${p.slug}`}
                  className="group overflow-hidden rounded-xl border border-line surface-hover block focus-ring"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {p.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/api/files/${p.coverImage}`} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <GradientCover seed={p.slug} className="h-full w-full" />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-fog-600">{p.category}</p>
                    <p className="mt-1 font-display text-sm font-semibold text-fog-100">{p.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      )}
      <footer className="pb-10 text-center text-xs text-fog-600">{settings.siteName}</footer>
    </article>
  );
}
