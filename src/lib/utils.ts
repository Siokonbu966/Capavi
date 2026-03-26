import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// キャパシティスコア計算
export function calculateCapacityScore(
  weeklyHours: number,
  continuityRate: number = 1.0
): number {
  const minutes = weeklyHours * 60;
  const threshold = 7 * 60; // 7時間 = 420分
  const alpha = 0.8;

  let rTime: number;
  if (minutes <= threshold) {
    rTime = minutes;
  } else {
    rTime = threshold + (minutes - threshold) * alpha;
  }

  return Math.round(rTime * continuityRate);
}

// 継続率の計算（過去の活動日数から）
export function calculateContinuityRate(daysSinceLastActivity: number): number {
  if (daysSinceLastActivity < 15) return 1.0;
  if (daysSinceLastActivity < 30) return 0.7;
  if (daysSinceLastActivity < 45) return 0.4;
  return 0.1;
}

// キャパシティのパーセンテージから色を決定
export function getCapacityColor(percentage: number): string {
  if (percentage >= 80) return "bg-[var(--color-success)]";
  if (percentage >= 50) return "bg-[var(--color-warning)]";
  return "bg-[var(--color-danger)]";
}

export function getCapacityTextColor(percentage: number): string {
  if (percentage >= 80) return "text-[var(--color-success)]";
  if (percentage >= 50) return "text-[var(--color-warning)]";
  return "text-[var(--color-danger)]";
}
