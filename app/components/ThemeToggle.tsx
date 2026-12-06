"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { FiSun, FiMoon } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

const emptySubscribe = () => () => {};

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { t } = useLanguage();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className={
          className ||
          "flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)]"
        }
      />
    );
  }

  const currentTheme = resolvedTheme || theme;
  const isDark = currentTheme === "dark";
  const actionLabel = `${t.nav.toggleTheme}: ${isDark ? "Light" : "Dark"}`;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={actionLabel}
      aria-pressed={isDark}
      title={actionLabel}
      className={
        className ||
        "flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] transition-[color,border-color,background-color,transform] duration-150 active:scale-95 shadow-xs cursor-pointer"
      }
    >
      {isDark ? (
        <FiSun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <FiMoon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
      <span className="sr-only">{t.nav.toggleTheme}</span>
    </button>
  );
}
