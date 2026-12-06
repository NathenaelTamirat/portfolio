"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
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

  // Dismiss touch-revealed overlay when tapping outside or pressing Escape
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
    el.scrollBy({ left: direction * 256, behavior: "smooth" });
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
      {/* Outer bordered frame with exact dagmawibabi.com p-2 and hover:rounded-xl hover:border-black transition */}
      <div className="group rounded border border-zinc-300 p-2 transition-[border-radius,border-color] duration-200 hover:rounded-xl hover:border-black dark:border-zinc-600 dark:hover:border-zinc-400">
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="no-scrollbar flex -ml-4 overflow-x-auto scroll-smooth snap-x snap-mandatory"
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
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/content:scale-110 group-data-[active=true]/content:scale-110"
                  />

                  {/* Text overlay hidden at rest; animated smoothly on hover, focus, or mobile touch */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/75 to-black/25 p-3.5 transition-[opacity,transform] duration-200 ease-out ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2 pointer-events-none group-hover/content:opacity-100 group-hover/content:translate-y-0 group-focus-within/content:opacity-100 group-focus-within/content:translate-y-0"
                    }`}
                  >
                    <span className="mb-1.5 w-fit rounded-full border border-black bg-white px-2.5 py-0.5 text-[10px] font-medium text-black dark:border-neutral-700 dark:bg-black dark:text-white">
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
                  className="min-w-0 shrink-0 grow-0 pl-4 basis-64 snap-start"
                >
                  <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-xs">
                    <div
                      data-active={isActive ? "true" : "false"}
                      className="group/content relative m-0 aspect-square h-full w-full overflow-clip rounded border border-zinc-200 p-0 transition-[border-color] duration-200 hover:border-black dark:border-zinc-800 dark:hover:border-zinc-500"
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
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Carousel Prev / Next Arrows matching dagmawibabi.com */}
      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        disabled={!canScrollPrev}
        aria-label="Previous slide"
        className="hidden lg:flex absolute -left-12 top-1/2 -translate-y-1/2 size-8 touch-manipulation items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-zinc-800 dark:text-zinc-200 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:border-black dark:hover:border-zinc-500 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
      >
        <FiArrowLeft className="size-4" aria-hidden="true" />
        <span className="sr-only">Previous slide</span>
      </button>

      <button
        type="button"
        onClick={() => scrollByCard(1)}
        disabled={!canScrollNext}
        aria-label="Next slide"
        className="hidden lg:flex absolute -right-12 top-1/2 -translate-y-1/2 size-8 touch-manipulation items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-zinc-800 dark:text-zinc-200 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:border-black dark:hover:border-zinc-500 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
      >
        <FiArrowRight className="size-4" aria-hidden="true" />
        <span className="sr-only">Next slide</span>
      </button>
    </div>
  );
}
