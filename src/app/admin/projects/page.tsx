import { getAllProjects } from "@/lib/content";
import { setProjectField, deleteProject, moveProject } from "@/app/admin/actions";
import ProjectList from "./ProjectList";

export const dynamic = "force-dynamic";

export default async function AdminProjects() {
  const projects = await getAllProjects();

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-fog-100">Projects</h1>
          <p className="mt-1 text-sm text-fog-500">
            {projects.length} project{projects.length === 1 ? "" : "s"} — visitors only see published ones.
          </p>
        </div>
        <a
          href="/admin/projects/new"
          className="rounded-xl bg-beam px-4 py-2 text-sm font-bold text-ink-950 transition hover:brightness-110"
        >
          + New project
        </a>
      </div>

      <ProjectList
        projects={projects}
        onToggle={setProjectField}
        onDelete={deleteProject}
        onMove={moveProject}
      />
    </section>
  );
}
