import { t } from "@/lib/i18n";
import {
  getPublishedAchievements,
  getPublishedProjects,
  getSettings,
} from "@/lib/content";
import Hero from "@/components/Hero";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import AchievementsTimeline from "@/components/AchievementsTimeline";
import ContactSection from "@/components/ContactSection";
import { Reveal, SectionHeading } from "@/components/Reveal";
import GradientCover from "@/components/GradientCover";

function formatAchievementDate(date: string, locale: string): string {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00Z`.slice(0, 11));
  if (Number.isNaN(parsed.getTime())) return date;
  try {
    return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(parsed);
  } catch {
    return date;
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === "en" ? "en" : "ar";
  const d = t(locale);

  const [settings, projects, achievements] = await Promise.all([
    getSettings(),
    getPublishedProjects(),
    getPublishedAchievements(),
  ]);

  const sectionsClass = "mx-auto w-full max-w-6xl px-5 md:px-8 py-24 md:py-32";

  return (
    <>
      <Hero
        lang={locale}
        d={{
          eyebrow: d.hero.eyebrow,
          lines: [d.hero.nameLine1, d.hero.nameLine2, d.hero.nameLine3],
          description: d.hero.description,
          primaryCta: d.hero.primaryCta,
          secondaryCta: d.hero.secondaryCta,
          scrollHint: d.hero.scrollHint,
        }}
        workHref="#work"
        contactHref="#contact"
      />

      {/* ── Selected Work ─────────────────────────────── */}
      <section id="work" className={sectionsClass}>
        <div className="mb-12 md:flex md:items-end md:justify-between">
          <SectionHeading
            label={d.sections.workLabel}
            title={d.sections.workTitle}
            intro={d.sections.workIntro}
          />
        </div>
        {projects.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-fog-500">
            {d.work.noProjects}
          </p>
        ) : (
          <ProjectsExplorer
            projects={projects}
            d={d.work}
            basePath={`/${lang}`}
          />
        )}
      </section>

      {/* ── Achievements ──────────────────────────────── */}
      <section
        id="achievements"
        className={`${sectionsClass} rounded-3xl`}
        style={{
          background:
            "linear-gradient(180deg, rgba(216,220,225,0.04), transparent 65%)",
        }}
      >
        <SectionHeading
          label={d.sections.achievementsLabel}
          title={d.sections.achievementsTitle}
          intro={d.sections.achievementsIntro}
          align="center"
        />
        <div className="mt-16">
          <AchievementsTimeline
            items={achievements}
            labels={achievements.map((a) => formatAchievementDate(a.date, locale))}
          />
        </div>
      </section>

      {/* ── About ─────────────────────────────────────── */}
      <section id="about" className={sectionsClass}>
        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <SectionHeading label={d.sections.aboutLabel} title={d.sections.aboutTitle} />
            <Reveal delay={0.2}>
              {settings.profileImage ? (
                <div className="mt-8 overflow-hidden rounded-2xl border border-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/files/${settings.profileImage}`}
                    alt={settings.name}
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <GradientCover seed={settings.name || "profile"} className="mt-8 aspect-[4/5] rounded-2xl border border-line" />
              )}
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="text-lg leading-loose text-fog-300 md:text-xl">{settings.bio}</p>
            </Reveal>

            {settings.skills.length > 0 && (
              <div className="mt-10">
                <Reveal>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-fog-600">
                    {d.sections.skillsTitle}
                  </h3>
                </Reveal>
                <Reveal delay={0.08}>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {settings.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg border border-line bg-ink-850/80 px-3 py-1.5 text-sm text-fog-300 transition-colors hover:border-beam/40 hover:text-beam"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
            )}

            {settings.interests.length > 0 && (
              <div className="mt-8">
                <Reveal>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-fog-600">
                    {d.sections.interestsTitle}
                  </h3>
                </Reveal>
                <Reveal delay={0.08}>
                  <ul className="mt-4 space-y-2">
                    {settings.interests.map((i) => (
                      <li key={i} className="flex items-center gap-3 text-fog-400">
                        <span className="h-px w-5 bg-beam/70" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────── */}
      <section
        id="contact"
        className={`${sectionsClass} pt-4`}
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(216,220,225,0.05), transparent 60%)",
        }}
      >
        <SectionHeading
          label={d.sections.contactLabel}
          title={d.sections.contactTitle}
        />
        <div className="mt-14">
          <ContactSection
            d={{ ...d.contact, contactTitle: d.contact.formTitle, contactIntro: d.sections.contactIntro }}
            settings={settings}
          />
        </div>
      </section>
    </>
  );
}
