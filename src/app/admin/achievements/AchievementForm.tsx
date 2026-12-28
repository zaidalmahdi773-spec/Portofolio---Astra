import type { Achievement } from "@/lib/types";
import ImageUploader from "@/components/admin/ImageUploader";

export default function AchievementForm({
  initial,
  action,
  submitLabel,
}: {
  initial?: Achievement;
  action: (fd: FormData) => Promise<void>;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-6">
      {initial && <input type="hidden" name="id" value={initial.id} />}
      <div>
        <label className="label" htmlFor="atitle">Title *</label>
        <input id="atitle" name="title" required maxLength={250} className="field"
          defaultValue={initial?.title} placeholder="e.g. Winner of the DX Hackathon" />
      </div>
      <div>
        <label className="label" htmlFor="adesc">Description</label>
        <textarea id="adesc" name="description" rows={4} maxLength={3000} className="field resize-y"
          defaultValue={initial?.description}
          placeholder="What was awarded, to whom, and what it signifies." />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="aorg">Issuing organization</label>
          <input id="aorg" name="organization" maxLength={200} className="field"
            defaultValue={initial?.organization} placeholder="e.g. Google" />
        </div>
        <div>
          <label className="label" htmlFor="adate">Achievement date</label>
          <input id="adate" name="date" type="date" className="field" defaultValue={initial?.date} />
        </div>
      </div>
      <ImageUploader
        name="certificate_image"
        initialKey={initial?.certificateImage}
        folder="achievements"
        label="Certificate / proof image"
        hint="Optional. Scaned certificate, medal photo, or any supporting visual."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="averify">External verification URL</label>
          <input id="averify" name="verify_url" type="url" dir="ltr" className="field"
            defaultValue={initial?.verifyUrl ?? ""} placeholder="https://… (e.g. credential link)" />
        </div>
        <div>
          <label className="label" htmlFor="aorder">Display order tie-breaker</label>
          <input id="aorder" name="sort_order" type="number" className="field no-spin"
            defaultValue={String(initial?.sortOrder ?? 0)} />
        </div>
      </div>
      <label className="flex w-fit cursor-pointer items-center gap-3 rounded-lg border border-line px-4 py-2.5">
        <input type="checkbox" name="published" defaultChecked={initial ? initial.published : true}
          className="h-4 w-4 accent-[var(--color-beam)]" />
        <span className="text-sm text-fog-300">Published</span>
      </label>
      <div className="flex gap-3 border-t border-line pt-6">
        <button
          type="submit"
          className="rounded-xl bg-beam px-6 py-3 text-sm font-bold text-ink-950 transition hover:brightness-110 active:scale-[0.99]"
        >
          {submitLabel}
        </button>
        <a href="/admin/achievements" className="rounded-xl border border-line px-6 py-3 text-sm font-semibold text-fog-300 hover:text-fog-100">
          Cancel
        </a>
      </div>
    </form>
  );
}
