"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { TbLanguage } from "react-icons/tb";
import { FiCheck } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { LANGUAGES, LanguageCode } from "../i18n/languages";

const emptySubscribe = () => () => {};

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const openMenu = useCallback(() => {
    const activeIdx = LANGUAGES.findIndex((item) => item.code === language);
    setFocusedIndex(activeIdx >= 0 ? activeIdx : 0);
    setIsOpen(true);
  }, [language]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setFocusedIndex(-1);
  }, []);

  const toggleMenu = useCallback(() => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [isOpen, closeMenu, openMenu]);

  useEffect(() => {
    if (isOpen && focusedIndex >= 0 && optionRefs.current[focusedIndex]) {
      optionRefs.current[focusedIndex]?.focus();
    }
  }, [isOpen, focusedIndex]);

  const handleSelect = useCallback(
    (code: LanguageCode) => {
      setLanguage(code);
      closeMenu();
      const selectedItem = LANGUAGES.find((item) => item.code === code);
      if (selectedItem) {
        setLiveAnnouncement(`Language changed to ${selectedItem.label}`);
      }
      triggerRef.current?.focus();
    },
    [setLanguage, closeMenu]
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, closeMenu]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev) => (prev + 1) % LANGUAGES.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) => (prev - 1 + LANGUAGES.length) % LANGUAGES.length);
        break;
      case "Home":
        e.preventDefault();
        setFocusedIndex(0);
        break;
      case "End":
        e.preventDefault();
        setFocusedIndex(LANGUAGES.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < LANGUAGES.length) {
          handleSelect(LANGUAGES[focusedIndex].code);
        }
        break;
      case "Escape":
        e.preventDefault();
        closeMenu();
        triggerRef.current?.focus();
        break;
      case "Tab":
        closeMenu();
        break;
    }
  };

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-11 w-11 sm:h-9 sm:w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)]"
      />
    );
  }

  const activeLanguage = LANGUAGES.find((item) => item.code === language);

  return (
    <div ref={containerRef} className="relative inline-block text-start" onKeyDown={handleKeyDown}>
      <div role="status" aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      <button
        ref={triggerRef}
        type="button"
        onClick={toggleMenu}
        aria-label={`${t.nav.selectLanguage}${activeLanguage ? ` (${activeLanguage.label})` : ""}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls="language-listbox"
        title={t.nav.selectLanguage}
        className={`flex h-11 w-11 sm:h-9 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-full border bg-[var(--surface-elevated)] text-xs font-medium text-[var(--text-secondary)] transition-[transform,color,border-color,background-color,box-shadow] duration-150 hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] shadow-xs cursor-pointer ${
          isOpen
            ? "border-[var(--accent-primary)] text-[var(--accent-ink)] ring-2 ring-[var(--accent-surface)]"
            : "border-[var(--border-subtle)]"
        }`}
      >
        <TbLanguage className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
        <span translate="no" className="hidden sm:inline tracking-tight uppercase font-mono">
          {language}
        </span>
      </button>

      {isOpen && (
        <div
          id="language-listbox"
          role="listbox"
          tabIndex={-1}
          aria-label={t.nav.selectLanguage}
          aria-activedescendant={focusedIndex >= 0 ? `lang-opt-${LANGUAGES[focusedIndex].code}` : undefined}
          className="absolute end-0 top-full mt-2 z-[var(--z-popover)] w-48 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]/95 p-1.5 shadow-xl backdrop-blur-md flex flex-col gap-1 focus:outline-none"
        >
          {LANGUAGES.map((item, index) => {
            const isSelected = item.code === language;
            const isFocused = index === focusedIndex;

            return (
              <button
                key={item.code}
                id={`lang-opt-${item.code}`}
                ref={(el) => {
                  optionRefs.current[index] = el;
                }}
                type="button"
                role="option"
                aria-selected={isSelected}
                tabIndex={isFocused ? 0 : -1}
                onClick={() => handleSelect(item.code)}
                className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 min-h-[44px] sm:min-h-[38px] text-xs font-medium cursor-pointer touch-manipulation whitespace-nowrap transition-[background-color,color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                  isSelected
                    ? "bg-[var(--accent-surface)] text-[var(--accent-ink)] font-semibold border border-[var(--accent-border)]"
                    : "border border-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                } ${isFocused && !isSelected ? "bg-[var(--surface-subtle)]" : ""}`}
              >
                <span translate="no" className="tracking-tight">
                  {item.label}
                </span>
                {isSelected ? (
                  <FiCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
                ) : (
                  <span translate="no" className="text-xs font-mono uppercase text-[var(--text-muted)]">
                    {item.code}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
