"use client";

import { cn, getCapacityColor } from "@/lib/utils";

interface CapacityBarProps {
  current: number;
  max: number;
  showValues?: boolean;
  size?: "sm" | "md" | "lg";
}

export function CapacityBar({
  current,
  max,
  showValues = true,
  size = "md",
}: CapacityBarProps) {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));
  const colorClass = getCapacityColor(percentage);

  const heightClass = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  }[size];

  return (
    <div className="w-full">
      <div
        className={cn(
          "w-full overflow-hidden rounded-full bg-[var(--color-bg-elevated)]",
          heightClass
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            colorClass
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValues && (
        <div className="mt-1 flex justify-between text-xs text-[var(--color-fg-muted)]">
          <span>{current.toLocaleString()} pt</span>
          <span>{max.toLocaleString()} pt</span>
        </div>
      )}
    </div>
  );
}
