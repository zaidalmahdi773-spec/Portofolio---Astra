import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSettings } from "@/lib/content";
import { isLocale } from "@/lib/i18n";

export default async function RootIndex() {
  const [settings, store] = await Promise.all([getSettings(), cookies()]);
  const preferred = store.get("locale")?.value;
  const lang =
    preferred && isLocale(preferred)
      ? preferred
      : isLocale(settings.defaultLanguage)
        ? settings.defaultLanguage
        : "ar";
  redirect(`/${lang}`);
}
