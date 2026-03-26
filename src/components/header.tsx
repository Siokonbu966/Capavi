"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderKanban, Users, CheckSquare, Settings, ChevronDown, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/", label: "プロジェクト", icon: FolderKanban },
  { href: "/members", label: "メンバー", icon: Users },
  { href: "/tasks", label: "タスク", icon: CheckSquare },
];

export function Header() {
  const pathname = usePathname();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg-base)]">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent-primary)]">
            <span className="text-sm font-bold text-white">C</span>
          </div>
          <span className="text-lg font-semibold text-[var(--color-fg-primary)]">Capavi</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || 
              (item.href !== "/" && pathname.startsWith(item.href));
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors duration-150",
                  isActive
                    ? "bg-[var(--color-accent-subtle)] text-[var(--color-accent-primary)]"
                    : "text-[var(--color-fg-secondary)] hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-fg-primary)]"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--color-fg-secondary)] transition-colors duration-150 hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-fg-primary)]"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-bg-elevated)]">
              <User className="h-4 w-4" />
            </div>
            <span>山田 太郎</span>
            <ChevronDown className="h-4 w-4" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] py-1 shadow-lg">
              <Link
                href="/settings/profile"
                className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-fg-secondary)] hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-fg-primary)]"
                onClick={() => setUserMenuOpen(false)}
              >
                <Settings className="h-4 w-4" />
                設定
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
