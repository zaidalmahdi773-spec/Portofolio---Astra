import { createAchievement } from "@/app/admin/actions";
import AchievementForm from "../AchievementForm";

export default function NewAchievement() {
  return (
    <section>
      <h1 className="font-display text-2xl font-bold text-fog-100">New achievement</h1>
      <p className="mt-1 mb-8 text-sm text-fog-500">Degrees, certificates, awards, recognitions — anything worth showing.</p>
      <AchievementForm action={createAchievement} submitLabel="Create achievement" />
    </section>
  );
}
