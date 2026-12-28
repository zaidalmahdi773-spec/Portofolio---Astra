import { notFound } from "next/navigation";
import { getAchievementById } from "@/lib/content";
import { updateAchievement } from "@/app/admin/actions";
import AchievementForm from "../AchievementForm";

export const dynamic = "force-dynamic";

export default async function EditAchievement({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const achievement = await getAchievementById(id);
  if (!achievement) notFound();

  return (
    <section>
      <h1 className="font-display text-2xl font-bold text-fog-100">Edit achievement</h1>
      <p className="mt-1 mb-8 text-sm text-fog-500">{achievement.title}</p>
      <AchievementForm initial={achievement} action={updateAchievement} submitLabel="Save changes" />
    </section>
  );
}
