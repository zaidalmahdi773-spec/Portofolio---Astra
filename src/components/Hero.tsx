"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useId, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";

export interface HeroDict {
  eyebrow: string;
  lines: string[];
  description: string;
  primaryCta: string;
  secondaryCta: string;
  scrollHint: string;
}

/**
 * Hero: staggered animated headline over an animated "beam network"
 * composition (SVG, GPU-cheap: opacity/transform only).
 */
export default function Hero({
  d,
  lang,
  workHref,
  contactHref,
}: {
  d: HeroDict;
  lang: Locale;
  workHref: string;
  contactHref: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const gridId = useId();

  const lines = d.lines;
  const reveal = useMemo(
    () => ({
      hidden: {},
      show: { transition: { staggerChildren: reduce ? 0 : 0.5 } },
    }),
    [reduce],
  );
  const lineVar = useMemo(
    () => ({
      hidden: { opacity: 0, y: reduce ? 0 : 46 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: reduce ? 0.3 : 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
      },
    }),
    [reduce],
  );

  return (
    <section id="top" ref={ref} className="relative flex min-h-[92vh] items-center overflow-hidden pt-24">
      {/* animated network composition */}
      <motion.div style={reduce ? undefined : { y: bgY, opacity: bgOpacity }} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <svg
          className="absolute -top-24 left-1/2 h-[130%] w-[140%] -translate-x-1/2 md:left-auto md:right-[-12%] md:h-screen md:w-[58vw] md:translate-x-0"
          viewBox="0 0 600 600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id={`${gridId}-g1`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5f6f8" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#d8dce1" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#9299a3" stopOpacity="0.18" />
            </linearGradient>
            <radialGradient id={`${gridId}-core`} cx="0.5" cy="0.42" r="0.5">
              <stop offset="0%" stopColor="#d8dce1" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#d8dce1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="220" y="40" width="290" height="290" rx="24" fill={`url(#${gridId}-core)`} />
          {/* constellation */}
          {[
            [300, 170, 250],
            [410, 135, 200],
            [465, 260, 170],
            [380, 330, 140],
            [485, 420, 120],
            [530, 120, 90],
            [330, 250, 80],
          ].map(([cx, cy, r], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={i === 6 ? 5 : 2.5}
              fill="#d8dce1"
              fillOpacity={0.8}
              animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
          {[
            "M300 170 L410 135 L465 260 L380 330 L300 170",
            "M410 135 L530 120",
            "M465 260 L485 420",
            "M380 330 L330 250 L300 170",
          ].map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke={`url(#${gridId}-g1)`}
              strokeWidth="1"
              strokeOpacity="0.5"
              initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: reduce ? 0.3 : 2.2, delay: 0.6 + i * 0.35, ease: "easeInOut" }}
            />
          ))}
          {/* sweeping highlight */}
          {!reduce && (
            <motion.circle
              cx="380"
              cy="250"
              r="120"
              stroke="#d8dce1"
              strokeOpacity="0.22"
              animate={{ scale: [0.7, 1.35], opacity: [0.5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </svg>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-full grid-overlay" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex items-center gap-3 text-xs font-medium tracking-widest text-beam/90 md:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-beam opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-beam" />
          </span>
          {d.eyebrow}
        </motion.p>

        <motion.h1
          variants={reveal}
          initial="hidden"
          animate="show"
          className="display max-w-3xl text-[clamp(2.6rem,7.5vw,5.5rem)] font-semibold text-fog-100"
        >
          {lines.map((line, i) => (
            <motion.span key={i} variants={lineVar} className="block overflow-hidden">
              <span className={i === lines.length - 1 ? "text-gradient" : ""}>{line}</span>
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: reduce ? 0.2 : 1.1 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-fog-500 md:text-lg"
        >
          {d.description}
        </motion.p>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: reduce ? 0.3 : 1.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={workHref}
            className="group relative overflow-hidden rounded-full bg-beam px-7 py-3.5 text-sm font-bold text-ink-950 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] focus-ring"
          >
            <span className="relative z-10">{d.primaryCta}</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href={contactHref}
            className="rounded-full border border-line-strong px-7 py-3.5 text-sm font-semibold text-fog-100 transition-colors hover:border-beam/60 hover:text-beam focus-ring"
          >
            {d.secondaryCta}
          </a>
        </motion.div>

        {!reduce && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.9, duration: 0.8 }}
            className="mt-16 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-fog-600"
          >
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              <svg width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 1v13M2 10l4 4 4-4" />
              </svg>
            </motion.span>
            {d.scrollHint}
          </motion.div>
        )}
      </div>
    </section>
  );
}
