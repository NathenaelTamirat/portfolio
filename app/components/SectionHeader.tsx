import React from "react";

type SectionHeaderProps = {
  index: string;
  headingId: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ index, headingId, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-8 sm:mb-10 flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4">
      <div className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className="font-mono text-xs font-semibold tabular-nums tracking-wider text-[var(--accent-ink)]"
        >
          {index}
        </span>
        <h2
          id={headingId}
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] scroll-mt-24"
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-[65ch] text-base leading-relaxed text-[var(--text-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
