import { Zap, User } from "lucide-react";
import { getMemberById, getEffectiveTaskScore, getSkillReductionRate, type Task } from "@/data/mock";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const assignee = task.assigneeId ? getMemberById(task.assigneeId) : null;
  const effectiveScore = getEffectiveTaskScore(task);
  const reductionRate = task.assigneeId 
    ? getSkillReductionRate(task.assigneeId, task.requiredSkills) 
    : 0;
  const hasReduction = reductionRate > 0;

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 transition-colors duration-150 hover:border-[var(--color-accent-subtle)]">
      {/* Title */}
      <h3 className="mb-3 font-medium text-[var(--color-fg-primary)]">
        {task.title}
      </h3>

      {/* Tags */}
      <div className="mb-3 flex flex-wrap gap-2">
        {task.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-[var(--color-bg-elevated)] px-2 py-0.5 text-xs text-[var(--color-fg-secondary)]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-[var(--color-fg-secondary)]">
          {assignee ? (
            <>
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-accent-subtle)] text-xs text-[var(--color-accent-primary)]">
                {assignee.avatar}
              </div>
              <span>{assignee.name}</span>
            </>
          ) : (
            <>
              <User className="h-4 w-4 text-[var(--color-fg-muted)]" />
              <span className="text-[var(--color-fg-muted)]">未割り当て</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Zap className="h-4 w-4 text-[var(--color-accent-primary)]" />
          {hasReduction ? (
            <span className="font-medium">
              <span className="text-[var(--color-fg-muted)] line-through">{task.score}</span>
              <span className="ml-1 text-[var(--color-success)]">{effectiveScore}pt</span>
              <span className="ml-1 text-xs text-[var(--color-success)]">(-{Math.round(reductionRate * 100)}%)</span>
            </span>
          ) : (
            <span className="font-medium text-[var(--color-accent-primary)]">{task.score}pt</span>
          )}
        </div>
      </div>
    </div>
  );
}
