"use client";

import React, { useState, useRef } from "react";
import { FiChevronDown } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { SectionHeader } from "./SectionHeader";

export default function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = (idx: number) => {
    setOpenIndex((current) => (current === idx ? null : idx));
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const total = t.faq.items.length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        buttonRefs.current[(index + 1) % total]?.focus();
        break;
      case "ArrowUp":
        e.preventDefault();
        buttonRefs.current[(index - 1 + total) % total]?.focus();
        break;
      case "Home":
        e.preventDefault();
        buttonRefs.current[0]?.focus();
        break;
      case "End":
        e.preventDefault();
        buttonRefs.current[total - 1]?.focus();
        break;
    }
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="pt-16 sm:pt-20 scroll-mt-20">
      <SectionHeader
        index="06"
        headingId="faq-heading"
        title={t.faq.sectionTitle}
        subtitle={t.faq.sectionSubtitle}
      />

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] divide-y divide-[var(--border-subtle)] overflow-hidden">
        {t.faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const questionId = `faq-q-${idx}`;
          const answerId = `faq-a-${idx}`;

          return (
            <div
              key={item.question}
              className={`transition-colors duration-150 ${
                isOpen
                  ? "border-s-2 border-s-[var(--accent-primary)] bg-[var(--surface-subtle)]/40"
                  : ""
              }`}
            >
              <h3>
                <button
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  type="button"
                  id={questionId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggle(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-start font-semibold text-base text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)] cursor-pointer min-h-[56px]"
                >
                  <span className="flex-1">{item.question}</span>
                  <FiChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-[var(--accent-ink)]"
                        : "text-[var(--text-muted)]"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              {isOpen && (
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className="px-5 sm:px-6 pb-6 pt-1 text-base leading-[1.65] text-[var(--text-secondary)] max-w-[68ch]"
                >
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
