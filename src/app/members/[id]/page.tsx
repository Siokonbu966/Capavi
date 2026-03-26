import Link from "next/link";
import { ArrowLeft, Settings, Zap } from "lucide-react";
import { TaskCard } from "@/components/task-card";
import { CapacityBar } from "@/components/ui/capacity-bar";
import { getMemberById, getTasksByMember, getUsedCapacity } from "@/data/mock";
import { notFound } from "next/navigation";

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = getMemberById(id);

  if (!member) {
    notFound();
  }

  const tasks = getTasksByMember(id);
  const usedCapacity = getUsedCapacity(id);
  const remainingCapacity = member.capacityScore - usedCapacity;
  const percentage = (remainingCapacity / member.capacityScore) * 100;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/members"
          className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--color-fg-secondary)] hover:text-[var(--color-fg-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          メンバー一覧に戻る
        </Link>

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent-subtle)] text-xl font-medium text-[var(--color-accent-primary)]">
              {member.avatar}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[var(--color-fg-primary)]">
                {member.name}
              </h1>
              <p className="mt-1 text-sm text-[var(--color-fg-secondary)]">
                週間活動時間: {member.weeklyHours}時間 | 継続率: {member.continuityRate * 100}%
              </p>
            </div>
          </div>

          <Link
            href="/settings/profile"
            className="flex items-center gap-2 rounded-lg bg-[var(--color-accent-primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            <Settings className="h-4 w-4" />
            設定を編集
          </Link>
        </div>
      </div>

      {/* Capacity Section */}
      <section className="mb-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-fg-primary)]">
          キャパシティ
        </h2>
        <div className="max-w-lg">
          <CapacityBar
            current={remainingCapacity}
            max={member.capacityScore}
            size="lg"
          />
          <div className="mt-3 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-[var(--color-fg-primary)]">
                {member.capacityScore.toLocaleString()}
              </p>
              <p className="text-xs text-[var(--color-fg-muted)]">総キャパシティ</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--color-warning)]">
                {usedCapacity.toLocaleString()}
              </p>
              <p className="text-xs text-[var(--color-fg-muted)]">使用中</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--color-success)]">
                {remainingCapacity.toLocaleString()}
              </p>
              <p className="text-xs text-[var(--color-fg-muted)]">残り</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="mb-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-fg-primary)]">
          技能スコア
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {member.skills.map((skill) => (
            <div
              key={skill.categoryId}
              className="rounded-lg bg-[var(--color-bg-elevated)] p-4"
            >
              <p className="mb-2 text-sm font-medium text-[var(--color-fg-primary)]">
                {skill.categoryName}
              </p>
              <div className="flex items-end justify-between">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-bg-base)]">
                  <div
                    className="h-full rounded-full bg-[var(--color-accent-primary)]"
                    style={{ width: `${Math.min(skill.score, 100)}%` }}
                  />
                </div>
                <span className="ml-3 text-sm font-medium text-[var(--color-accent-primary)]">
                  {skill.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tasks Section */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-fg-primary)]">
          担当タスク ({tasks.length}件)
        </h2>
        {tasks.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        ) : (
          <p className="text-[var(--color-fg-muted)]">
            担当しているタスクはありません
          </p>
        )}
      </section>
    </div>
  );
}
