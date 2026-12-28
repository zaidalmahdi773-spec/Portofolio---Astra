import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/content";
import { updateProject } from "@/app/admin/actions";
import ProjectForm from "../ProjectForm";

export const dynamic = "force-dynamic";

export default async function EditProject({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  return (
    <section>
      <h1 className="font-display text-2xl font-bold text-fog-100">Edit project</h1>
      <p className="mt-1 mb-8 truncate font-mono text-xs text-fog-600">{project.slug}</p>
      <ProjectForm initial={project} action={updateProject} submitLabel="Save changes" />
    </section>
  );
}
