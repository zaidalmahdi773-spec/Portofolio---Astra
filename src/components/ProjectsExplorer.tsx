"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import type { WorkDict } from "@/lib/dict";
import GradientCover from "./GradientCover";

/** Asymmetric editorial grid; featured projects span wide. */
export default function ProjectsExplorer({
  projects,
  d,
  basePath,
}: {
  projects: Project[];
  d: WorkDict;
  basePath: string;
}) {
  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean));
    return [d.all, ...Array.from(set)];
  }, [projects, d.all]);

  const [active, setActive] = useState(d.all);
  const reduce = useReducedMotion();

  const visible = useMemo(
    () => (active === d.all ? projects : projects.filter((p) => p.category === active)),
    [projects, active, d.all],
  );

  return (
    <div>
      {/* filters */}
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 focus-ring ${
              active === c ? "text-ink-950" : "text-fog-400 hover:text-fog-100"
            }`}
          >
            {active === c && (
              <motion.span
                layoutId={reduce ? undefined : "catPill"}
                className="absolute inset-0 rounded-full bg-beam"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {active !== c && <span className="absolute inset-0 rounded-full border border-line" />}
            <span className="relative z-10">{c}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-fog-500">
          {d.emptyFiltered}
        </p>
      ) : (
        <LayoutGroup>
          <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  d={d}
                  href={basePath + "/work/" + p.slug}
                  index={i}
                  wide={Boolean(p.featured) && active === d.all}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      )}
    </div>
  );
}

function ProjectCard({
  project: p,
  href,
  index,
  d,
  wide,
}: {
  project: Project;
  href: string;
  index: number;
  d: WorkDict;
  wide: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      layout
      href={href}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 34, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-900 card-hover focus-ring ${
        wide ? "md:col-span-2 md:row-span-1" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${wide ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
        {p.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/api/files/${p.coverImage}`}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <GradientCover
            seed={p.slug}
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
        {/* hover veil */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
        {p.featured && (
          <span className="absolute top-3 start-3 rounded-full border border-beam/50 bg-ink-950/70 px-3 py-1 text-[10px] font-bold tracking-widest text-beam backdrop-blur">
            {d.featured}
          </span>
        )}
        {/* quick-link orb */}
        <span className="absolute bottom-3 end-3 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-beam text-ink-950 opacity-0 shadow-lg shadow-beam/20 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" className="rtl:flip">
            <path d="M2 12L12 2M5 2h7v7" />
          </svg>
        </span>
      </div>

      <div className="relative p-5">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase">
          {p.category && <span className="text-beam">{p.category}</span>}
          {p.projectDate && (
            <>
              <span className="text-fog-600">·</span>
              <span className="text-fog-600">{p.projectDate}</span>
            </>
          )}
        </div>
        <h3 className="font-display text-xl font-semibold text-fog-100 transition-colors group-hover:text-white">
          {p.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fog-500">{p.shortDescription}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-md border border-line bg-ink-800/60 px-2 py-1 text-[10px] font-medium text-fog-400">
              {tech}
            </span>
          ))}
          {p.technologies.length > 4 && (
            <span className="rounded-md px-2 py-1 text-[10px] font-medium text-fog-600">
              +{p.technologies.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.a>
  );
}
