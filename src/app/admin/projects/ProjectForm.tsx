import type { Project } from "@/lib/types";
import { TagsField } from "@/components/admin/TagsField";
import ImageUploader from "@/components/admin/ImageUploader";
import GalleryUploader from "@/components/admin/GalleryUploader";

export default function ProjectForm({
  initial,
  action,
  submitLabel,
}: {
  initial?: Project;
  action: (fd: FormData) => Promise<void>;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-6">
      {initial && <input type="hidden" name="id" value={initial.id} />}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="ptitle">Title *</label>
          <input id="ptitle" name="title" required maxLength={200} className="field"
            defaultValue={initial?.title} placeholder="e.g. Realtime Whiteboard" />
        </div>
        <div>
          <label className="label" htmlFor="pslug">
            Slug <span className="text-fog-600">(recommended URL name)</span>
          </label>
          <input id="pslug" name="slug" maxLength={90} className="field font-mono text-xs" dir="ltr"
            defaultValue={initial?.slug} placeholder="auto-generated from title if empty" />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="pshort">Short description *</label>
        <input id="pshort" name="short_description" required maxLength={600} className="field"
          defaultValue={initial?.shortDescription}
          placeholder="One sentence shown on the card" />
      </div>

      <div>
        <label className="label" htmlFor="pfull">Full description</label>
        <textarea id="pfull" name="full_description" rows={7} maxLength={15000} className="field resize-y"
          defaultValue={initial?.fullDescription}
          placeholder="Tell the story: the problem, your solution, what makes it remarkable. Separate paragraphs with a blank line." />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="pcat">Category</label>
          <input id="pcat" name="category" maxLength={80} className="field"
            defaultValue={initial?.category} placeholder="e.g. Web app" list="cats" />
          <datalist id="cats">
            <option value="Web app" />
            <option value="Website" />
            <option value="Interactive" />
            <option value="AI project" />
            <option value="Open source" />
          </datalist>
        </div>
        <div>
          <label className="label" htmlFor="pdate">Project date</label>
          <input id="pdate" name="project_date" type="date" className="field"
            defaultValue={initial?.projectDate} />
        </div>
      </div>

      <TagsField
        name="technologies"
        initial={initial?.technologies}
        label="Technologies & tools"
        placeholder="Type a technology and press Enter (e.g. Next.js)"
      />

      <ImageUploader
        name="cover_image"
        initialKey={initial?.coverImage}
        folder="projects"
        label="Cover image"
        hint="Shown at the top of the project page and on cards. 16:10 or wider works best."
      />

      <GalleryUploader initialKeys={initial?.gallery} name="gallery" label="Gallery images" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="plive">Live project URL</label>
          <input id="plive" name="live_url" type="url" dir="ltr" className="field"
            defaultValue={initial?.liveUrl ?? ""} placeholder="https://…" />
        </div>
        <div>
          <label className="label" htmlFor="psrc">Source code URL</label>
          <input id="psrc" name="source_url" type="url" dir="ltr" className="field"
            defaultValue={initial?.sourceUrl ?? ""} placeholder="https://github.com/…" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="porder">Display order</label>
          <input id="porder" name="sort_order" type="number" className="field no-spin"
            defaultValue={String(initial?.sortOrder ?? 0)} />
        </div>
        <label className="flex cursor-pointer items-center gap-3 self-end rounded-lg border border-line px-4 py-2.5">
          <input type="checkbox" name="featured" defaultChecked={initial?.featured}
            className="h-4 w-4 accent-[var(--color-beam)]" />
          <span className="text-sm text-fog-300">Featured project</span>
        </label>
        <label className="flex cursor-pointer items-center gap-3 self-end rounded-lg border border-line px-4 py-2.5">
          <input type="checkbox" name="published" defaultChecked={initial ? initial.published : true}
            className="h-4 w-4 accent-[var(--color-beam)]" />
          <span className="text-sm text-fog-300">Published</span>
        </label>
      </div>

      <div className="flex gap-3 border-t border-line pt-6">
        <button
          type="submit"
          className="rounded-xl bg-beam px-6 py-3 text-sm font-bold text-ink-950 transition hover:brightness-110 active:scale-[0.99]"
        >
          {submitLabel}
        </button>
        <a href="/admin/projects" className="rounded-xl border border-line px-6 py-3 text-sm font-semibold text-fog-300 hover:text-fog-100">
          Cancel
        </a>
      </div>
    </form>
  );
}
