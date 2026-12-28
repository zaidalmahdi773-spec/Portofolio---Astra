import { getAllAchievements } from "@/lib/content";
import { setAchievementField, deleteAchievement } from "@/app/admin/actions";
import AchievementList from "./AchievementList";

export const dynamic = "force-dynamic";

export default async function AdminAchievements() {
  const items = await getAllAchievements();

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-fog-100">Achievements</h1>
          <p className="mt-1 text-sm text-fog-500">
            {items.length} achievement{items.length === 1 ? "" : "s"} — ordered by date on the public timeline.
          </p>
        </div>
        <a
          href="/admin/achievements/new"
          className="rounded-xl bg-beam px-4 py-2 text-sm font-bold text-ink-950 transition hover:brightness-110"
        >
          + New achievement
        </a>
      </div>
      <AchievementList items={items} onToggle={setAchievementField} onDelete={deleteAchievement} />
    </section>
  );
}
