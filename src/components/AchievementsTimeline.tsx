"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Achievement } from "@/lib/types";
import GradientCover from "./GradientCover";

/**
 * Vertical rail timeline with alternating content and staggered reveals.
 */
export default function AchievementsTimeline({
  items,
  labels,
}: {
  items: Achievement[];
  labels: string[];
}) {
  const reduce = useReducedMotion();
  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-fog-500">
        —
      </p>
    );
  }

  return (
    <div className="relative mx-auto max-w-3xl">
      {/* rail */}
      <motion.div
        className="absolute top-0 bottom-0 w-px bg-line start-6 md:start-1/2 md:-translate-x-1/2"
        initial={reduce ? undefined : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        style={{ transformOrigin: "top" }}
      />

      <ol className="space-y-10">
        {items.map((a, i) => {
          const left = i % 2 === 0;
          return (
            <motion.li
              key={a.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative ps-16 md:ps-0"
            >
              {/* node */}
              <span
                className={`absolute top-6 flex h-3.5 w-3.5 items-center justify-center start-6 -translate-x-[7px] md:start-1/2 md:translate-x-0`}
              >
                <span className="absolute h-full w-full rounded-full bg-beam/50 blur-[6px]" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-beam" />
              </span>

              <div
                className={`md:grid md:grid-cols-2 md:items-center ${
                  left ? "" : "md:[direction:rtl]"
                }`}
              >
                <div
                  className={`md:[direction:ltr] ${left ? "md:col-start-1 md:pe-12 md:text-end" : "md:col-start-2 md:ps-12"}`}
                >
                  <p className="mb-1 text-xs font-bold tracking-[0.25em] text-beam uppercase">
                    {labels[i] ?? ""}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-fog-100">{a.title}</h3>
                  <p className="mt-1 text-sm text-fog-600">{a.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-fog-500">{a.description}</p>
                  {a.verifyUrl && (
                    <a
                      href={a.verifyUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-beam hover:underline focus-ring"
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                        <path d="M8 0H4v1h3.3L1 7.3l.7.7L8 1.7V5h1V0H8Z" />
                      </svg>
                      <span>verify</span>
                    </a>
                  )}
                </div>
                <div
                  className={`mt-4 md:mt-0 md:[direction:ltr] ${
                    left ? "md:col-start-2 md:ps-12" : "md:col-start-1 md:pe-12"
                  }`}
                >
                  {a.certificateImage ? (
                    <div className="skill-cert overflow-hidden rounded-xl border border-line surface-hover">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/api/files/${a.certificateImage}`}
                        alt={a.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover cursor-zoom-in"
                      />
                    </div>
                  ) : (
                    <GradientCover seed={a.id} className="aspect-[4/3] rounded-xl border border-line opacity-80" />
                  )}
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
