"use client";

import { useState } from "react";
import Image from "next/image";
import { FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

type CertificateBase = {
  preview: string;
  link: string;
  width: number;
  height: number;
};

const certificateAssets: CertificateBase[] = [
  {
    preview: "/certificates/udacity-android.png",
    link: "https://www.udacity.com/certificate/e/284fd838-0d6e-11f0-b8d4-3bb125f78943",
    width: 600,
    height: 463,
  },
  {
    preview: "/certificates/udacity-ai.png",
    link: "https://www.udacity.com/certificate/e/6c3de1ca-12d7-11f0-b448-43b9926fad29",
    width: 600,
    height: 463,
  },
  {
    preview: "/certificates/udacity-data-analyst.png",
    link: "https://www.udacity.com/certificate/e/546eec08-1c80-11f0-9ff0-7f21adfdda5b",
    width: 600,
    height: 463,
  },
  {
    preview: "/certificates/udacity-tech-scholarship.png",
    link: "https://www.udacity.com/certificate/e/cfbb5a40-03b2-11f0-aee9-57e6f6f42d1e",
    width: 600,
    height: 463,
  },
  {
    preview: "/certificates/stanford-code-in-place.png",
    link: "https://codeinplace.stanford.edu/cip5/certificate/p1oxia",
    width: 600,
    height: 425,
  },
  {
    preview: "/certificates/alx-professional-foundations.png",
    link: "https://savanna.alxafrica.com/certificates/7pLMPxrseN",
    width: 1280,
    height: 720,
  },
];

export default function CertificateDock() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = certificateAssets.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const certData = certificateAssets.map((asset, index) => {
    const item = t.certificates.items[index] || {
      title: "Certificate",
      subtitle: "Verified",
    };
    return {
      ...asset,
      title: item.title,
      subtitle: item.subtitle,
    };
  });

  const item1 = certData[currentIndex];
  const item2 = certData[(currentIndex + 1) % total];

  return (
    <div
      className="w-full flex flex-col items-center focus-visible:outline-none"
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.certificates.sectionTitle}
    >
      {/* Mobile View: 1 Certificate Card */}
      <div className="w-full sm:hidden">
        <CertificateCard cert={item1} />
      </div>

      {/* Desktop / Tablet View: 2 Certificate Cards */}
      <div className="hidden sm:grid sm:grid-cols-2 gap-6 w-full">
        <CertificateCard cert={item1} />
        <CertificateCard cert={item2} />
      </div>

      {/* Navigation Controls & Direct Step Indicators */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          aria-label={t.certificates.prev}
          onClick={handlePrev}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] transition-[border-color,color,transform] duration-150 hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] cursor-pointer active:scale-95"
        >
          <FiChevronLeft size={18} aria-hidden="true" />
        </button>

        {/* Direct Pagination Indicators (K5: >=24px / 44px touch targets) */}
        <div className="flex items-center gap-1" role="group" aria-label="Certificate index">
          {certData.map((cert, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={cert.link}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`${idx + 1} / ${total}: ${cert.title}`}
                aria-current={isActive ? "true" : undefined}
                className="flex h-11 min-w-[28px] items-center justify-center rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                    isActive
                      ? "w-6 bg-[var(--accent-primary)]"
                      : "w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <span
          aria-live="polite"
          className="min-w-[4.5ch] text-center text-xs font-mono tabular-nums text-[var(--text-muted)] select-none"
        >
          {String(currentIndex + 1).padStart(2, "0")}&nbsp;/&nbsp;{String(total).padStart(2, "0")}
        </span>

        <button
          type="button"
          aria-label={t.certificates.next}
          onClick={handleNext}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] transition-[border-color,color,transform] duration-150 hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] cursor-pointer active:scale-95"
        >
          <FiChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function CertificateCard({
  cert,
}: {
  cert: {
    title: string;
    subtitle: string;
    preview: string;
    link: string;
    width: number;
    height: number;
  };
}) {
  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--accent-border)] hover:shadow-md focus-within:ring-2 focus-within:ring-[var(--focus-ring)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--surface-canvas)]">
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)]">
        <Image
          src={cert.preview}
          alt={`${cert.title} — Verified Credential by ${cert.subtitle}`}
          fill
          sizes="(max-width: 640px) 100vw, 480px"
          className="object-contain p-2.5"
        />
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <h3 translate="no" className="text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-snug">
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 focus:outline-none group-hover:text-[var(--accent-ink)] transition-colors"
          >
            {cert.title}
          </a>
        </h3>
        <span
          translate="no"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ink)]"
        >
          <span>{cert.subtitle}</span>
          <FiExternalLink size={13} aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
