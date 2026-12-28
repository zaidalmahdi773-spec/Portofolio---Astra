import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const META = {
  ar: {
    title: "NEXT — استوديو هندسة إبداعية",
    description:
      "مواقع شركات وتطبيقات تفاعلية وتجارب مدعومة بالذكاء الاصطناعي. نصمّمها ونبرمجها بأيدينا، من الفكرة حتى الإطلاق.",
  },
  en: {
    title: "NEXT — Creative engineering studio",
    description:
      "Company websites, interactive apps and AI-powered experiences. Designed and coded by hand, from first idea to launch.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = isLocale(rawLang) ? rawLang : "ar";
  const meta = META[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${lang}` },
    openGraph: {
      title: meta.title,
      description: meta.description,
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
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <>{children}</>;
}
