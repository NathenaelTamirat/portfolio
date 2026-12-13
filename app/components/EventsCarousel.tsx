"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

export type EventMeta = {
  image: string;
  alt: string;
  url?: string;
};

const arrowClass =
  "hidden lg:flex absolute top-1/2 -translate-y-1/2 size-8 touch-manipulation items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black text-zinc-800 dark:text-zinc-200 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:border-black dark:hover:border-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer";

export default function EventsCarousel({ eventMetadata }: { eventMetadata: EventMeta[] }) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPointerType = useRef<string>("mouse");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Same motion as dagmawibabi.com: an endless loop that advances one card every
  // two seconds. It pauses while someone is hovering, focusing or reading a card.
  const [plugins] = useState(() => [
    Autoplay({
      delay: 2000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
    }),
  ]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true }, plugins);

  // Hold still while a tapped card shows its description; resume once it closes
  useEffect(() => {
    if (activeIndex === null) return;
    const autoplay = emblaApi?.plugins()?.autoplay;
    autoplay?.stop();
    return () => autoplay?.play();
  }, [activeIndex, emblaApi]);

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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      emblaApi?.scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      emblaApi?.scrollNext();
    }
  };

  return (
    <div
      ref={containerRef}
      className="reveal relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.events.sectionTitle}
      onKeyDown={handleKeyDown}
    >
      <div className="group rounded border border-zinc-300 p-2 transition-[border-radius,border-color] duration-200 hover:rounded-xl hover:border-black dark:border-zinc-600 dark:hover:border-zinc-400">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex -ml-4 touch-pan-y">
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
                    draggable={false}
                    className="object-cover transition-transform duration-300 ease-out group-hover/content:scale-110 group-data-[active=true]/content:scale-110"
                  />

                  {/* Description: revealed by hover, keyboard focus, or a first tap on touch screens */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/80 to-black/40 p-3 transition-[opacity,translate] duration-200 ease-out ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2 pointer-events-none group-hover/content:opacity-100 group-hover/content:translate-y-0 group-has-focus-visible/content:opacity-100 group-has-focus-visible/content:translate-y-0"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="w-fit rounded-full border border-black bg-white px-2.5 py-0.5 text-[10px] font-medium text-black dark:border-neutral-700 dark:bg-black dark:text-white">
                        {event.role}
                      </span>
                      {meta.url && <FiArrowUpRight className="size-4 shrink-0 text-white" aria-hidden="true" />}
                    </div>
                    <h3 className="text-[13px] font-bold text-white leading-snug">
                      {event.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-emerald-400">
                      {event.subtitle}
                    </p>
                    <p className="mt-1 text-[11px] leading-normal text-zinc-200">
                      {event.description}
                    </p>
                  </div>
                </>
              );

              return (
                <div
                  key={idx}
                  role="group"
                  aria-roledescription="slide"
                  className="min-w-0 shrink-0 grow-0 pl-4 basis-64"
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
                          draggable={false}
                          aria-label={`${event.title} — ${event.subtitle}`}
                          onPointerDown={(e) => {
                            lastPointerType.current = e.pointerType;
                          }}
                          onClick={(e) => {
                            // On touch devices, first tap reveals the description; second tap opens the link
                            if (lastPointerType.current === "touch" && !isActive) {
                              e.preventDefault();
                              setActiveIndex(idx);
                            }
                          }}
                          className="relative block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500 cursor-pointer"
                        >
                          {innerContent}
                        </a>
                      ) : (
                        <button
                          type="button"
                          aria-pressed={isActive}
                          aria-label={`${event.title} — ${event.subtitle}`}
                          onClick={() => setActiveIndex(isActive ? null : idx)}
                          className="relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500 cursor-pointer"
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

      <button type="button" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous slide" className={`${arrowClass} -left-12`}>
        <FiArrowLeft className="size-4" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => emblaApi?.scrollNext()} aria-label="Next slide" className={`${arrowClass} -right-12`}>
        <FiArrowRight className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
