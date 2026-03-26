import { TaskCard } from "@/components/task-card";
import { tasks } from "@/data/mock";

export default function TasksPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--color-fg-primary)]">
          タスク
        </h1>
        <p className="mt-1 text-sm text-[var(--color-fg-secondary)]">
          すべてのタスク一覧
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
