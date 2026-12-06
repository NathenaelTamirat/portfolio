"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

export type EventMeta = {
  image: string;
  alt: string;
  url?: string;
};

export default function EventsCarousel({ eventMetadata }: { eventMetadata: EventMeta[] }) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPointerType = useRef<string>("mouse");

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  // Dismiss touch-revealed overlay when tapping outside
  useEffect(() => {
    if (activeIndex === null) return;

    const handleOutsidePointer = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveIndex(null);
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 272, behavior: "smooth" });
  };

  const handleTrackKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByCard(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByCard(1);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.events.sectionTitle}
      onKeyDown={handleTrackKeyDown}
    >
      {/* Outer bordered frame matching dagmawibabi.com */}
      <div className="group rounded border border-zinc-300 dark:border-zinc-800 p-2 transition-[border-radius,border-color] duration-200 hover:rounded-xl hover:border-black dark:hover:border-zinc-600">
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory"
        >
          {t.events.items.map((event, idx) => {
            const meta = eventMetadata[idx] || eventMetadata[0];
            const isActive = activeIndex === idx;

            const innerContent = (
              <>
                <Image
                  src={meta.image}
                  alt={meta.alt}
                  fill
                  sizes="256px"
                  className="object-cover transition-transform duration-300 group-hover/content:scale-110 group-data-[active=true]/content:scale-110"
                />

                {/* Text overlay hidden at rest; revealed on hover (desktop), focus, or touch (mobile) */}
                <div
                  className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/75 to-black/30 p-3.5 transition-opacity duration-200 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0 group-hover/content:opacity-100 group-focus-within/content:opacity-100"
                  }`}
                >
                  <span className="mb-1.5 w-fit rounded-full border border-white/25 bg-black/75 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                    {event.role}
                  </span>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    {event.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-400">
                    {event.subtitle}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-200 line-clamp-3">
                    {event.description}
                  </p>
                </div>
              </>
            );

            return (
              <div
                key={event.title + idx}
                role="group"
                aria-roledescription="slide"
                className="w-64 shrink-0 snap-start"
              >
                <div
                  data-active={isActive ? "true" : "false"}
                  className="group/content relative aspect-square w-full overflow-hidden rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 transition-[border-color] duration-200 hover:border-black dark:hover:border-zinc-500"
                >
                  {meta.url ? (
                    <a
                      href={meta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${event.title} — ${event.subtitle}`}
                      onPointerDown={(e) => {
                        lastPointerType.current = e.pointerType;
                      }}
                      onClick={(e) => {
                        // On touch devices, first tap reveals the text overlay; second tap opens the link
                        if (lastPointerType.current === "touch" && activeIndex !== idx) {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                      className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500 cursor-pointer"
                    >
                      {innerContent}
                    </a>
                  ) : (
                    <button
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`${event.title} — ${event.subtitle}`}
                      onClick={() => setActiveIndex(isActive ? null : idx)}
                      className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500 cursor-pointer"
                    >
                      {innerContent}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Prev / Next Arrows matching dagmawibabi.com */}
      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        disabled={!canScrollPrev}
        aria-label="Previous event"
        className="hidden lg:flex absolute -left-12 top-1/2 -translate-y-1/2 size-8 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 shadow-xs transition-colors hover:border-black dark:hover:border-zinc-500 hover:text-emerald-500 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
      >
        <FiChevronLeft className="size-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => scrollByCard(1)}
        disabled={!canScrollNext}
        aria-label="Next event"
        className="hidden lg:flex absolute -right-12 top-1/2 -translate-y-1/2 size-8 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 shadow-xs transition-colors hover:border-black dark:hover:border-zinc-500 hover:text-emerald-500 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
      >
        <FiChevronRight className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
