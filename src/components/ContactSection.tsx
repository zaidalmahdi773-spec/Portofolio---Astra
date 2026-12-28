"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { ContactDict } from "@/lib/dict";
import type { Setting } from "@/lib/types";

const ICONS: Record<string, React.ReactNode> = {
  GitHub: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.6 4.7 18.7 5 18.7 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5Z" /></svg>
  ),
  LinkedIn: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>
  ),
  Twitter: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.2 2.3h3.3l-7.3 8.3 8.6 11.1h-6.7l-5.2-6.9-6 6.9H1.6l7.8-8.9L1.2 2.3H8l4.7 6.3 5.5-6.3Zm-1.2 17.5h1.8L6.9 4.1H5l12 15.7Z" /></svg>
  ),
};

export default function ContactSection({
  d,
  settings,
}: {
  d: ContactDict;
  settings: Setting;
}) {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="grid gap-12 md:grid-cols-2">
      {/* left: info */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <h3 className="display text-2xl font-semibold text-fog-100">{d.contactTitle}</h3>
        <p className="mt-3 max-w-md text-fog-500">{d.contactIntro}</p>

        {settings.contactEmail && (
          <a
            href={`mailto:${settings.contactEmail}`}
            className="group mt-8 inline-flex items-center gap-3 rounded-2xl border border-line surface px-5 py-4 focus-ring"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-beam-deep to-violet text-ink-950">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-fog-600">{d.viaEmail}</span>
              <span className="block font-medium text-fog-100 group-hover:text-beam transition-colors">
                {settings.contactEmail}
              </span>
            </span>
          </a>
        )}

        {settings.socials.length > 0 && (
          <div className="mt-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-fog-600">{d.socials}</p>
            <div className="flex flex-wrap gap-3">
              {settings.socials.map((s) => (
                <motion.a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  whileHover={reduce ? undefined : { y: -3 }}
                  className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-fog-300 transition-colors hover:border-beam/50 hover:text-beam focus-ring"
                >
                  {ICONS[s.label] ?? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M14 3h7v7M21 3l-9 9M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
                    </svg>
                  )}
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* right: functional form */}
      <motion.form
        onSubmit={submit}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-line bg-ink-900/60 p-6 backdrop-blur-sm"
        noValidate
      >
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-fog-600">{d.formTitle}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="cf-name">{d.formName}</label>
            <input id="cf-name" className="field" value={form.name} autoComplete="name"
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="cf-email">{d.formEmail}</label>
            <input id="cf-email" type="email" dir="ltr" className="field" value={form.email} autoComplete="email"
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
        </div>
        <div className="mt-4">
          <label className="label" htmlFor="cf-message">{d.formMessage}</label>
          <textarea id="cf-message" rows={5} className="field resize-y" value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="mt-5 w-full rounded-xl bg-beam py-3 text-sm font-bold text-ink-950 transition-all duration-200 hover:brightness-110 active:scale-[0.99] disabled:opacity-60 focus-ring"
        >
          {status === "sending" ? d.formSending : d.formSend}
        </button>
        {status === "done" && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
            {d.formSuccess}
          </motion.p>
        )}
        {status === "error" && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {d.formRequired || d.formError}
          </motion.p>
        )}
      </motion.form>
    </div>
  );
}
