"use client";

import { TagsField } from "@/components/admin/TagsField";
import ImageUploader from "@/components/admin/ImageUploader";

/**
 * Socials are edited as free lines: Label | https://url
 * Kept simple for a non-technical owner; parsed into JSON on save.
 */
export default function SettingsForm({
  initial,
  action,
}: {
  initial: {
    siteName: string;
    name: string;
    jobTitle: string;
    bio: string;
    profileImage: string | null;
    skills: string[];
    interests: string[];
    contactEmail: string;
    location: string;
    socials: { label: string; url: string }[];
    defaultLanguage: "ar" | "en";
  };
  action: (fd: FormData) => Promise<void>;
}) {
  return (
    <form action={action} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="ssite">Site name</label>
          <input id="ssite" name="site_name" maxLength={120} className="field"
            defaultValue={initial.siteName} placeholder="Shown in footer / metadata" />
        </div>
        <div>
          <label className="label" htmlFor="sname">Your name *</label>
          <input id="sname" name="name" required maxLength={120} className="field"
            defaultValue={initial.name} />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="stitle">Professional title</label>
        <input id="stitle" name="job_title" maxLength={200} className="field"
          defaultValue={initial.jobTitle} placeholder="e.g. Full-stack developer" />
      </div>

      <div>
        <label className="label" htmlFor="sbio">Biography</label>
        <textarea id="sbio" name="bio" rows={6} maxLength={8000} className="field resize-y"
          defaultValue={initial.bio}
          placeholder="A few paragraphs about who you are and what you build. Write Arabic if your site is primarily Arabic." />
      </div>

      <ImageUploader
        name="profile_image"
        initialKey={initial.profileImage}
        folder="profile"
        label="Profile image"
        hint="Portrait orientation (4:5) looks best in the About section."
      />

      <TagsField name="skills" initial={initial.skills} label="Skills & technologies" placeholder="Add a skill and press Enter" />
      <TagsField name="interests" initial={initial.interests} label="Interests & specializations" placeholder="Add one and press Enter" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="semail">Contact email</label>
          <input id="semail" name="contact_email" type="email" dir="ltr" maxLength={200} className="field"
            defaultValue={initial.contactEmail} placeholder="you@example.com" />
        </div>
        <div>
          <label className="label" htmlFor="sloc">Location (displayed in contact)</label>
          <input id="sloc" name="location" maxLength={200} className="field" defaultValue={initial.location}
            placeholder="e.g. Riyadh, Saudi Arabia" />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="ssocials">Social links — one per line as: Label | https://url</label>
        <textarea
          id="ssocials"
          name="socials"
          rows={5}
          dir="ltr"
          className="field font-mono text-xs resize-y"
          defaultValue={initial.socials.map((s) => `${s.label} | ${s.url}`).join("\n")}
          placeholder={"GitHub | https://github.com/username\nLinkedIn | https://linkedin.com/in/username"}
        />
      </div>

      <div>
        <label className="label" htmlFor="slang">Default website language</label>
        <select id="slang" name="default_language" className="field max-w-56" defaultValue={initial.defaultLanguage}>
          <option value="ar">Arabic (العربية)</option>
          <option value="en">English</option>
        </select>
      </div>

      <div className="flex gap-3 border-t border-line pt-6">
        <button
          type="submit"
          className="rounded-xl bg-beam px-6 py-3 text-sm font-bold text-ink-950 transition hover:brightness-110 active:scale-[0.99]"
        >
          Save settings
        </button>
      </div>
    </form>
  );
}
