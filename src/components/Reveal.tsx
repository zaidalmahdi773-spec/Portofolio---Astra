"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

/** Scroll-triggered entrance with stagger support. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Section label + big editorial heading */
export function SectionHeading({
  label,
  title,
  intro,
  align = "start",
}: {
  label: string;
  title: string;
  intro?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <Reveal>
        <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.35em] text-beam/90 uppercase" style={align === "center" ? { justifyContent: "center" } : undefined}>
          <span className="inline-block h-px w-8 bg-beam/60" />
          {label}
          {align === "center" && <span className="inline-block h-px w-8 bg-beam/60" />}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display mt-4 text-4xl font-semibold text-fog-100 md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.16}>
          <p className={`mt-4 max-w-xl text-base leading-relaxed text-fog-500 ${align === "center" ? "mx-auto" : ""}`}>
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
