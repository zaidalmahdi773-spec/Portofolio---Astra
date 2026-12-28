import { redirect } from "next/navigation";
import { getSettings } from "@/lib/content";

export default async function RootIndex() {
  const settings = await getSettings();
  redirect(`/${settings.defaultLanguage}`);
}
