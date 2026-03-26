import Link from "next/link";
import { CapacityBar } from "@/components/ui/capacity-bar";
import { FolderKanban, Users } from "lucide-react";
import type { Project } from "@/data/mock";
import { getProjectTotalCapacity, getProjectUsedCapacity, getTasksByProject } from "@/data/mock";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const totalCapacity = getProjectTotalCapacity(project.id);
  const usedCapacity = getProjectUsedCapacity(project.id);
  const remainingCapacity = totalCapacity - usedCapacity;
  const taskCount = getTasksByProject(project.id).length;

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-colors duration-150 hover:border-[var(--color-accent-subtle)] hover:bg-[var(--color-bg-elevated)]">
        {/* Header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-accent-subtle)]">
            <FolderKanban className="h-5 w-5 text-[var(--color-accent-primary)]" />
          </div>
          <h3 className="text-lg font-semibold text-[var(--color-fg-primary)]">
            {project.name}
          </h3>
        </div>

        {/* Stats */}
        <div className="mb-4 flex gap-4 text-sm text-[var(--color-fg-secondary)]">
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            <span>{project.memberIds.length}人</span>
          </div>
          <div className="text-[var(--color-fg-muted)]">|</div>
          <div>タスク: {taskCount}件</div>
        </div>

        {/* Capacity */}
        <div>
          <p className="mb-2 text-xs text-[var(--color-fg-secondary)]">
            全体キャパシティ
          </p>
          <CapacityBar
            current={remainingCapacity}
            max={totalCapacity}
          />
        </div>
      </div>
    </Link>
  );
}
