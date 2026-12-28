import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import SolarJourney from "@/components/solar/SolarJourney";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SolarJourney lang={lang} />;
}
