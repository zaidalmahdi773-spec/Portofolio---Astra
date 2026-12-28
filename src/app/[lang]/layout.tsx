import { notFound } from "next/navigation";
import { isLocale, LOCALES, t } from "@/lib/i18n";
import { getSettings } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = isLocale(rawLang) ? rawLang : "ar";
  const settings = await getSettings();
  return {
    title: {
      default: `${settings.name} — ${settings.jobTitle || "Portfolio"}`,
      template: `%s — ${settings.name}`,
    },
    description: settings.jobTitle || settings.bio.slice(0, 160) || "Developer portfolio",
    alternates: { canonical: `/${lang}` },
    openGraph: {
      title: `${settings.name} — ${settings.jobTitle || "Portfolio"}`,
      description: settings.jobTitle,
      type: "website",
      locale: lang,
    },
  };
}

export default async function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) notFound();
  const lang = rawLang;
  const d = t(lang);
  const otherLang: "ar" | "en" = lang === "ar" ? "en" : "ar";

  const settings = await getSettings();

  const hrefs = [
    { href: "#work", label: d.nav.work },
    { href: "#achievements", label: d.nav.achievements },
    { href: "#about", label: d.nav.about },
    { href: "#contact", label: d.nav.contact },
  ];

  return (
    <div className="page-fade">
      <Starfield />
      <Nav
        lang={lang}
        hrefs={hrefs}
        otherHref={`/${otherLang}`}
        brand={settings.name}
      />
      <main className="relative z-10">{children}</main>
      <Footer
        name={settings.name}
        madeWith={d.footer.madeWith}
        allRights={d.footer.allRights}
        year={String(new Date().getFullYear())}
        socials={settings.socials}
        backTop={d.footer.backTop}
      />
    </div>
  );
}
