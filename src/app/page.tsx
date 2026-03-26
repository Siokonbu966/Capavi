import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/mock";

export default function HomePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--color-fg-primary)]">
          プロジェクト
        </h1>
        <p className="mt-1 text-sm text-[var(--color-fg-secondary)]">
          組織内で動いているプロジェクト一覧
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
