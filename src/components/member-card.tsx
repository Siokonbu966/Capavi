import Link from "next/link";
import { CapacityBar } from "@/components/ui/capacity-bar";
import { User } from "lucide-react";
import type { Member } from "@/data/mock";
import { getUsedCapacity, getTasksByMember } from "@/data/mock";

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  const usedCapacity = getUsedCapacity(member.id);
  const remainingCapacity = member.capacityScore - usedCapacity;
  const taskCount = getTasksByMember(member.id).length;

  return (
    <Link href={`/members/${member.id}`}>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 transition-colors duration-150 hover:border-[var(--color-accent-subtle)] hover:bg-[var(--color-bg-elevated)]">
        {/* Header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-subtle)] text-sm font-medium text-[var(--color-accent-primary)]">
            {member.avatar}
          </div>
          <div>
            <h3 className="font-medium text-[var(--color-fg-primary)]">
              {member.name}
            </h3>
            <p className="text-xs text-[var(--color-fg-muted)]">
              担当タスク: {taskCount}件
            </p>
          </div>
        </div>

        {/* Capacity */}
        <div>
          <p className="mb-2 text-xs text-[var(--color-fg-secondary)]">
            キャパシティ
          </p>
          <CapacityBar
            current={remainingCapacity}
            max={member.capacityScore}
          />
        </div>
      </div>
    </Link>
  );
}
