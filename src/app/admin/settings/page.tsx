import { getSettings } from "@/lib/content";
import { getUser } from "@/lib/auth";
import { saveSettings } from "@/app/admin/actions";
import SettingsForm from "./SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettings() {
  const [settings, user] = await Promise.all([getSettings(), getUser()]);

  return (
    <section>
      <h1 className="font-display text-2xl font-bold text-fog-100">Site settings</h1>
      <p className="mt-1 text-sm text-fog-500">Profile, contact and language defaults.</p>

      <SettingsForm initial={settings} action={saveSettings} />

      <div className="mt-10 rounded-2xl border border-line bg-ink-900/60 p-6 text-sm text-fog-500">
        <h2 className="font-display text-lg font-semibold text-fog-100">Administrators</h2>
        <p className="mt-2 leading-relaxed">
          The dashboard is currently open — no sign-in required. Current sign-in:{" "}
          <code className="text-fog-300">{user?.email ?? "none (open access)"}</code>.
          To require the owner account again, set <code className="text-beam">ADMIN_REQUIRE_LOGIN=1</code>{" "}
          (and <code className="text-beam">ADMIN_EMAIL</code>) in the environment and restart the app.
        </p>
      </div>
    </section>
  );
}
