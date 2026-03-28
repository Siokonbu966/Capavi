"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp, Save, Plus, X, Trash2 } from "lucide-react";
import { calculateCapacityScore } from "@/lib/utils";
import { skillCategories, members, type SkillScore } from "@/data/mock";

export default function MemberSettingsPage() {
  // デモ用：最初のメンバーのデータを使用
  const currentMember = members[0];

  const [weeklyHours, setWeeklyHours] = useState(currentMember.weeklyHours);
  const [selectedSkills, setSelectedSkills] = useState<SkillScore[]>(currentMember.skills);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [skillAnswers, setSkillAnswers] = useState<Record<string, number>>({
    fe1: 50,
    fe2: 50,
    be1: 25,
    be2: 25,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const continuityRate = currentMember.continuityRate;
  const capacityScore = calculateCapacityScore(weeklyHours, continuityRate);

  // 選択済みスキルのカテゴリIDリスト
  const selectedCategoryIds = selectedSkills.map((s) => s.categoryId);

  // 追加可能なスキルカテゴリ（未選択のもの）
  const availableCategories = skillCategories.filter(
    (cat) => !selectedCategoryIds.includes(cat.id)
  );

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSkillAnswer = (questionId: string, value: number) => {
    setSkillAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleAddSkill = (categoryId: string) => {
    const category = skillCategories.find((c) => c.id === categoryId);
    if (category) {
      setSelectedSkills((prev) => [
        ...prev,
        { categoryId: category.id, categoryName: category.name, score: 0 },
      ]);
      setExpandedCategories((prev) => [...prev, categoryId]);
    }
    setIsModalOpen(false);
  };

  const handleRemoveSkill = (categoryId: string) => {
    setSelectedSkills((prev) => prev.filter((s) => s.categoryId !== categoryId));
    setExpandedCategories((prev) => prev.filter((id) => id !== categoryId));
  };

  const handleSave = () => {
    alert("設定を保存しました（デモ）");
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-6">
        <Link
          href={`/members/${currentMember.id}`}
          className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--color-fg-secondary)] hover:text-[var(--color-fg-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          戻る
        </Link>
        <h1 className="text-2xl font-bold text-[var(--color-fg-primary)]">
          メンバー設定
        </h1>
        <p className="mt-1 text-sm text-[var(--color-fg-secondary)]">
          キャパシティと技能スコアを設定します
        </p>
      </div>

      {/* Capacity Settings */}
      <section className="mb-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-fg-primary)]">
          キャパシティ設定
        </h2>

        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-[var(--color-fg-primary)]">
            週間活動時間
          </label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="1"
              max="49"
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Math.min(49, Math.max(1, Number(e.target.value))))}
              className="w-24 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3 text-center text-lg font-medium text-[var(--color-fg-primary)] focus:border-[var(--color-accent-primary)] focus:outline-none"
            />
            <span className="text-sm text-[var(--color-fg-secondary)]">時間/週</span>
          </div>
          <p className="mt-2 text-xs text-[var(--color-fg-muted)]">
            ※ 1〜49時間で設定（7時間超過分は×0.8で計算されます）
          </p>
        </div>

        {/* Score Preview */}
        <div className="rounded-lg bg-[var(--color-bg-elevated)] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[var(--color-fg-secondary)]">
                現在のキャパシティスコア
              </p>
              <p className="text-3xl font-bold text-[var(--color-accent-primary)]">
                {capacityScore.toLocaleString()} <span className="text-lg font-normal">pt</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[var(--color-fg-secondary)]">継続率</p>
              <p className="text-xl font-semibold text-[var(--color-fg-primary)]">
                {(continuityRate * 100).toFixed(0)}%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Settings */}
      <section className="mb-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[var(--color-fg-primary)]">
              技能スコア設定
            </h2>
            <p className="mt-1 text-sm text-[var(--color-fg-secondary)]">
              自身が持つ技能を追加し、レベルを設定してください
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            disabled={availableCategories.length === 0}
            className="flex items-center gap-2 rounded-lg bg-[var(--color-accent-primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            追加
          </button>
        </div>

        {selectedSkills.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[var(--color-border)] p-8 text-center">
            <p className="text-[var(--color-fg-muted)]">
              技能が登録されていません
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-3 text-sm text-[var(--color-accent-primary)] hover:underline"
            >
              + 技能を追加する
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {selectedSkills.map((skill) => {
              const category = skillCategories.find((c) => c.id === skill.categoryId);
              const isExpanded = expandedCategories.includes(skill.categoryId);

              if (!category) return null;

              return (
                <div
                  key={skill.categoryId}
                  className="overflow-hidden rounded-lg border border-[var(--color-border)]"
                >
                  {/* Category Header */}
                  <div className="flex items-center bg-[var(--color-bg-elevated)]">
                    <button
                      onClick={() => toggleCategory(skill.categoryId)}
                      className="flex flex-1 items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[var(--color-border)]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-[var(--color-fg-primary)]">
                          {category.name}
                        </span>
                        <span className="rounded-full bg-[var(--color-accent-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--color-accent-primary)]">
                          スコア: {skill.score}
                        </span>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-[var(--color-fg-secondary)]" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-[var(--color-fg-secondary)]" />
                      )}
                    </button>
                    <button
                      onClick={() => handleRemoveSkill(skill.categoryId)}
                      className="px-3 py-3 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-danger)]"
                      title="この技能を削除"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Questions */}
                  {isExpanded && (
                    <div className="space-y-4 bg-[var(--color-bg-base)] p-4">
                      {category.questions.map((question) => (
                        <div key={question.id}>
                          <p className="mb-3 text-sm font-medium text-[var(--color-fg-primary)]">
                            {question.text}
                          </p>
                          <div className="space-y-2">
                            {question.options.map((option) => (
                              <label
                                key={option.value}
                                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-[var(--color-bg-elevated)]"
                              >
                                <input
                                  type="radio"
                                  name={question.id}
                                  value={option.value}
                                  checked={skillAnswers[question.id] === option.value}
                                  onChange={() => handleSkillAnswer(question.id, option.value)}
                                  className="h-4 w-4 accent-[var(--color-accent-primary)]"
                                />
                                <span className="text-sm text-[var(--color-fg-secondary)]">
                                  {option.label}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Link
          href={`/members/${currentMember.id}`}
          className="rounded-lg border border-[var(--color-border)] px-6 py-2 text-sm font-medium text-[var(--color-fg-secondary)] transition-colors hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-fg-primary)]"
        >
          キャンセル
        </Link>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-[var(--color-accent-primary)] px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
        >
          <Save className="h-4 w-4" />
          保存
        </button>
      </div>

      {/* Skill Selection Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-4">
              <h3 className="text-lg font-semibold text-[var(--color-fg-primary)]">
                技能を追加
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1 text-[var(--color-fg-muted)] transition-colors hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-fg-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="max-h-[60vh] overflow-y-auto p-4">
              {availableCategories.length === 0 ? (
                <p className="py-8 text-center text-[var(--color-fg-muted)]">
                  追加できる技能がありません
                </p>
              ) : (
                <div className="space-y-2">
                  {availableCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleAddSkill(category.id)}
                      className="flex w-full items-center justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3 text-left transition-colors hover:border-[var(--color-accent-primary)] hover:bg-[var(--color-accent-subtle)]"
                    >
                      <div>
                        <p className="font-medium text-[var(--color-fg-primary)]">
                          {category.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--color-fg-muted)]">
                          質問数: {category.questions.length}件
                        </p>
                      </div>
                      <Plus className="h-5 w-5 text-[var(--color-accent-primary)]" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="border-t border-[var(--color-border)] px-6 py-4">
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-fg-secondary)] transition-colors hover:bg-[var(--color-bg-elevated)]"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
