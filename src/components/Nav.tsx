"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/lib/i18n";

export default function Nav({
  lang,
  hrefs,
  otherHref,
  brand,
}: {
  lang: Locale;
  hrefs: { href: string; label: string }[];
  otherHref: string;
  brand: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const label = lang === "ar" ? "EN" : "ع";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={reduce ? false : { y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-line bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-2.5 focus-ring rounded">
          {/* brand pill: same pill also opens admin (always visible) */}
          <a
            href="/admin"
            className="group flex items-center gap-2.5 focus-ring rounded"
            aria-label="لوحة التحكم"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-beam-deep to-violet text-sm font-bold text-ink-950">
              {brand.slice(0, 2)}
            </span>
            <span className="font-display text-sm font-semibold tracking-wide text-fog-100 group-hover:text-white transition-colors">
              {brand}
            </span>
          </a>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {hrefs.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative px-3 py-2 text-sm text-fog-300 transition-colors hover:text-fog-100 focus-ring rounded"
            >
              {l.label}
              <span className="absolute inset-x-3 -bottom-px h-px scale-x-0 bg-beam transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href={otherHref}
            className="ms-2 rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-fog-300 transition-colors hover:border-line-strong hover:text-beam focus-ring"
          >
            {label}
          </a>
        </div>

        {/* mobile */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-fog-100 md:hidden focus-ring"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
        >
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M2 1l14 10M16 1L2 11" /> : <path d="M1 1h16M1 6h16M1 11h12" />}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden border-b border-line bg-ink-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {hrefs.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line/60 py-3 text-fog-300 last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <a href={otherHref} className="py-3 text-sm font-semibold text-beam">
                {lang === "ar" ? "English" : "العربية"}
              </a>
              <a
                href="/admin"
                onClick={() => setOpen(false)}
                className="mt-1 border-t border-line/60 pt-3 text-sm font-semibold text-beam hover:underline"
              >
                {lang === "ar" ? "لوحة التحكم" : "Admin"}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
