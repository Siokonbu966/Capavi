import { MemberCard } from "@/components/member-card";
import { members } from "@/data/mock";

export default function MembersPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--color-fg-primary)]">
          全体メンバー
        </h1>
        <p className="mt-1 text-sm text-[var(--color-fg-secondary)]">
          組織に属しているメンバー一覧
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}
