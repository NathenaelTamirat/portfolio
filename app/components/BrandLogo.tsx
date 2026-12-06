"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { FiDownload, FiCopy, FiCheck, FiExternalLink } from "react-icons/fi";

type BrandLogoProps = {
  className?: string;
  size?: number;
  priority?: boolean;
};

export function BrandLogo({ className = "", size = 64, priority = false }: BrandLogoProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liveStatus, setLiveStatus] = useState("");
  const [menuPos, setMenuPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        closeMenu();
      }
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeMenu();
        triggerRef.current?.focus();
      }
    }

    if (menuOpen) {
      document.addEventListener("mousedown", handleOutside);
      document.addEventListener("keydown", handleKey);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen, closeMenu]);

  const openMenuAt = useCallback((clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const menuWidth = 228;
      const maxX = Math.max(0, window.innerWidth - rect.left - menuWidth - 16);
      const rawX = clientX - rect.left;
      const clampedX = Math.max(0, Math.min(rawX, maxX));
      const clampedY = Math.max(0, clientY - rect.top);
      setMenuPos({ x: clampedX, y: clampedY });
    }
    setMenuOpen(true);
  }, []);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    openMenuAt(e.clientX, e.clientY);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if ((e.shiftKey && e.key === "F10") || e.key === "ContextMenu") {
      e.preventDefault();
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        openMenuAt(rect.left, rect.bottom);
      }
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText("https://nathenaeltamirat.dev");
      setCopied(true);
      setLiveStatus("Portfolio URL copied to clipboard");
      setTimeout(() => {
        setCopied(false);
        setMenuOpen(false);
        setLiveStatus("");
        triggerRef.current?.focus();
      }, 1200);
    } catch {
      setLiveStatus("Unable to copy URL");
    }
  };

  return (
    <div ref={containerRef} className="relative inline-flex select-none">
      <div role="status" aria-live="polite" className="sr-only">
        {liveStatus}
      </div>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          if (menuOpen) {
            closeMenu();
          } else {
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) openMenuAt(rect.left, rect.bottom);
          }
        }}
        onContextMenu={handleContextMenu}
        onKeyDown={handleKeyDown}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        title="Nathenael Tamirat brand mark (Click or right-click for brand assets)"
        aria-label="Nathenael Tamirat brand assets menu"
        className={`relative shrink-0 overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-xs cursor-pointer transition-[transform,border-color,box-shadow] duration-200 hover:scale-105 hover:border-[var(--accent-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.jpeg"
          alt="Nathenael Tamirat emblem logo"
          fill
          sizes={`${size}px`}
          priority={priority}
          className="object-cover"
        />
      </button>

      {menuOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Brand resources and assets"
          style={{ top: `${menuPos.y + 8}px`, insetInlineStart: `${menuPos.x}px` }}
          className="absolute z-[var(--z-popover)] min-w-[228px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]/95 p-1.5 shadow-xl backdrop-blur-md text-xs focus:outline-none"
        >
          <div className="px-2.5 py-2 text-xs font-semibold tracking-wide text-[var(--text-muted)] border-b border-[var(--border-subtle)] mb-1">
            Brand Assets
          </div>

          <a
            role="menuitem"
            href="/logo.png"
            download="Nathenael-Tamirat-Logo.png"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] hover:bg-[var(--accent-surface)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:bg-[var(--accent-surface)] focus-visible:text-[var(--accent-ink)] transition-[background-color,color] duration-150 cursor-pointer min-h-[40px]"
          >
            <FiDownload size={14} className="shrink-0" aria-hidden="true" />
            <span>Download Logo (PNG)</span>
          </a>

          <a
            role="menuitem"
            href="/logo.jpeg"
            download="Nathenael-Tamirat-Emblem.jpeg"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] hover:bg-[var(--accent-surface)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:bg-[var(--accent-surface)] focus-visible:text-[var(--accent-ink)] transition-[background-color,color] duration-150 cursor-pointer min-h-[40px]"
          >
            <FiDownload size={14} className="shrink-0" aria-hidden="true" />
            <span>Download Emblem (JPEG)</span>
          </a>

          <a
            role="menuitem"
            href="/Nathenael.jpeg"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] hover:bg-[var(--accent-surface)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:bg-[var(--accent-surface)] focus-visible:text-[var(--accent-ink)] transition-[background-color,color] duration-150 cursor-pointer min-h-[40px]"
          >
            <FiExternalLink size={14} className="shrink-0" aria-hidden="true" />
            <span>View Portrait Photo</span>
          </a>

          <button
            type="button"
            role="menuitem"
            onClick={handleCopyLink}
            className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] hover:bg-[var(--accent-surface)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:bg-[var(--accent-surface)] focus-visible:text-[var(--accent-ink)] transition-[background-color,color] duration-150 cursor-pointer min-h-[40px] text-start"
          >
            {copied ? (
              <>
                <FiCheck size={14} className="shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
                <span className="text-[var(--accent-ink)] font-semibold">Link Copied</span>
              </>
            ) : (
              <>
                <FiCopy size={14} className="shrink-0" aria-hidden="true" />
                <span>Copy Portfolio URL</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
