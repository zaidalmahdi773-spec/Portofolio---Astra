import { createProject } from "@/app/admin/actions";
import ProjectForm from "../ProjectForm";

export default function NewProject() {
  return (
    <section>
      <h1 className="font-display text-2xl font-bold text-fog-100">New project</h1>
      <p className="mt-1 mb-8 text-sm text-fog-500">Fill in what you have — you can edit everything later.</p>
      <ProjectForm action={createProject} submitLabel="Create project" />
    </section>
  );
}
