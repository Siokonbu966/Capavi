import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";
import { MemberCard } from "@/components/member-card";
import { TaskCard } from "@/components/task-card";
import { CapacityBar } from "@/components/ui/capacity-bar";
import { getProjectById, getMembersByProject, getTasksByProject, getProjectTotalCapacity, getProjectUsedCapacity } from "@/data/mock";
import { notFound } from "next/navigation";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const members = getMembersByProject(id);
  const tasks = getTasksByProject(id);
  const totalCapacity = getProjectTotalCapacity(id);
  const usedCapacity = getProjectUsedCapacity(id);
  const remainingCapacity = totalCapacity - usedCapacity;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--color-fg-secondary)] hover:text-[var(--color-fg-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          プロジェクト一覧に戻る
        </Link>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-fg-primary)]">
              {project.name}
            </h1>
            <p className="mt-1 text-sm text-[var(--color-fg-secondary)]">
              メンバー: {members.length}人 | タスク: {tasks.length}件
            </p>
          </div>
        </div>

        {/* Project Capacity */}
        <div className="mt-4 max-w-md">
          <p className="mb-2 text-sm text-[var(--color-fg-secondary)]">
            プロジェクト全体のキャパシティ
          </p>
          <CapacityBar
            current={remainingCapacity}
            max={totalCapacity}
            size="lg"
          />
        </div>
      </div>

      {/* Members Section */}
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-fg-primary)]">
          メンバー
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* Tasks Section */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-fg-primary)]">
          タスク
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </section>
    </div>
  );
}
