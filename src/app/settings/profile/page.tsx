"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp, Save } from "lucide-react";
import { calculateCapacityScore } from "@/lib/utils";
import { skillCategories, members } from "@/data/mock";

export default function MemberSettingsPage() {
  // デモ用：最初のメンバーのデータを使用
  const currentMember = members[0];

  const [weeklyHours, setWeeklyHours] = useState(currentMember.weeklyHours);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["frontend"]);
  const [skillAnswers, setSkillAnswers] = useState<Record<string, number>>({
    fe1: 50,
    fe2: 50,
    be1: 25,
    be2: 25,
  });

  const continuityRate = currentMember.continuityRate;
  const capacityScore = calculateCapacityScore(weeklyHours, continuityRate);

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
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-fg-primary)]">
          技能スコア設定
        </h2>
        <p className="mb-4 text-sm text-[var(--color-fg-secondary)]">
          各カテゴリの質問に回答して、技能レベルを設定してください
        </p>

        <div className="space-y-3">
          {skillCategories.map((category) => {
            const isExpanded = expandedCategories.includes(category.id);

            return (
              <div
                key={category.id}
                className="overflow-hidden rounded-lg border border-[var(--color-border)]"
              >
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full items-center justify-between bg-[var(--color-bg-elevated)] px-4 py-3 text-left transition-colors hover:bg-[var(--color-border)]"
                >
                  <span className="font-medium text-[var(--color-fg-primary)]">
                    {category.name}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-[var(--color-fg-secondary)]" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-[var(--color-fg-secondary)]" />
                  )}
                </button>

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
    </div>
  );
}
