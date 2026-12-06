"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
  FaTiktok,
  FaTelegram,
} from "react-icons/fa6";
import {
  FiMail,
  FiMessageCircle,
  FiExternalLink,
  FiArrowUpRight,
  FiArrowUp,
  FiArrowDown,
  FiCopy,
  FiCheck,
  FiMapPin,
} from "react-icons/fi";
import CertificateDock from "./components/CertificateDock";
import SkillsSection from "./components/SkillsSection";
import FaqSection from "./components/FaqSection";
import { SectionHeader } from "./components/SectionHeader";
import { useLanguage } from "./context/LanguageContext";

const EMAIL_ADDRESS = "nathenaeltamiratbizuneh@gmail.com";

const eventMetadata = [
  {
    image: "/events/gdg-bits-welcome.jpeg",
    alt: "Nathenael Tamirat at the GDG on Campus BITS College welcome banner",
    url: "https://t.me/c/2427984782/107",
  },
  {
    image: "/events/break-the-pattern-summit.png",
    alt: "Organizing team at the Break The Pattern tech summit",
    url: "https://www.linkedin.com/posts/gdg-oncampus-bitscollege_breakthepattern-wtmethiopia-gdgocbits-activity-7458118452424159233-Wdes?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFVXqtsBafaRDuqsVWPcb1btlhJG2zERAgk",
  },
  {
    image: "/events/campus-developer-workshop.png",
    alt: "Nathenael Tamirat conducting developer training in campus lab",
    url: "https://t.me/c/2427984782/46",
  },
  {
    image: "/events/cursor-ai-hackathon.jpeg",
    alt: "Nathenael Tamirat with fellow developers at Cursor AI Hackathon Ethiopia",
    url: undefined,
  },
  {
    image: "/events/virtual-tech-webinar.jpeg",
    alt: "Virtual Google Meet technical webinar session with Abel Hubena",
    url: "https://t.me/c/2427984782/59",
  },
];

const experienceMetadata = [
  {
    proofLink: "https://lewidentalclinic.com/login",
    skills: ["Clinical Management", "Web Application", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    proofLink: "https://github.com/NathenaelTamirat",
    skills: ["HTML5", "JavaScript", "TypeScript", "React", "Software Development"],
  },
  {
    proofLink: "https://github.com/NathenaelTamirat",
    skills: ["Team Leadership", "Software Development", "Community Building"],
  },
  {
    proofLink: "https://github.com/NathenaelTamirat",
    skills: ["React", "Tailwind CSS", "TypeScript", "HTML5", "JavaScript"],
  },
];

const projectMetadata = [
  {
    url: "https://yomtechsolution.com",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    url: "https://lewidentalclinic.com/login",
    skills: [
      "Full-Stack Web Development",
      "Healthcare Software",
      "System Design",
      "UI/UX Design",
      "Authentication",
      "Database Management",
      "Business Process Automation",
    ],
  },
  {
    url: "https://www.bitscollege.edu.et",
    skills: ["Institutional Portal", "Responsive Design", "Web Development"],
  },
  {
    url: "https://sheba-extentionz.vercel.app",
    skills: ["E-commerce", "Modern UI", "Catalog Showcase"],
  },
  {
    url: "https://nahom-dental-clinic.vercel.app/#/",
    skills: ["Web App", "Appointment System", "Patient Portal"],
  },
  {
    url: undefined,
    skills: ["Issue Tracking", "Workflow Automation", "System Design"],
  },
];

export default function Home() {
  const { t } = useLanguage();
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pb-[max(4rem,env(safe-area-inset-bottom))] outline-none"
    >
      <div id="top" className="scroll-mt-24" />

      {/* Hero Section (H1–H4, AD1–AD5) */}
      <section
        aria-labelledby="hero-heading"
        className="py-10 sm:py-16 lg:py-20 border-b border-[var(--border-subtle)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Primary Editorial Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-surface)] px-3 py-1 text-xs font-medium text-[var(--accent-ink)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
              />
              <span>{t.hero.availableForWork}</span>
            </div>

            <div className="flex flex-col gap-2">
              <h1
                id="hero-heading"
                translate="no"
                className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[var(--text-primary)]"
              >
                Nathenael Tamirat
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[var(--accent-ink)]">
                {t.hero.role}
              </p>
            </div>

            {/* Narrative Bio (T1: >=16px, T4: 45-75ch) */}
            <div className="flex flex-col gap-4 max-w-[62ch] text-base leading-[1.65] text-[var(--text-secondary)]">
              <p>{t.hero.bioP1}</p>
              <p>{t.hero.bioP2}</p>
            </div>

            {/* Primary & Secondary Action Hierarchy (H1, H7, K3) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-on-primary)] px-5 py-2.5 text-sm font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] cursor-pointer w-full sm:w-auto"
              >
                <FiMail size={16} aria-hidden="true" />
                <span>{t.connect.getInTouch}</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] text-[var(--text-primary)] px-5 py-2.5 text-sm font-medium transition-[border-color,color,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] cursor-pointer w-full sm:w-auto"
              >
                <span>{t.nav.viewProjects}</span>
                <FiArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            {/* Social Channels Dock (K5: >=44px touch targets) */}
            <nav
              aria-label="Social links and contact channels"
              className="flex flex-wrap gap-2 pt-2"
            >
              <SocialLink
                href="https://www.linkedin.com/in/nathenael-tamirat/"
                label="LinkedIn Profile"
                icon={<FaLinkedin size={18} aria-hidden="true" />}
              />
              <SocialLink
                href="https://github.com/NathenaelTamirat"
                label="GitHub Profile"
                icon={<FaGithub size={18} aria-hidden="true" />}
              />
              <SocialLink
                href={`mailto:${EMAIL_ADDRESS}`}
                label="Send Email"
                icon={<FiMail size={18} aria-hidden="true" />}
              />
              <SocialLink
                href="https://t.me/nathenaeltamirat"
                label="Telegram Channel"
                icon={<FaTelegram size={18} aria-hidden="true" />}
              />
              <SocialLink
                href="https://x.com/Nathenaeltamira"
                label="X (Twitter) Profile"
                icon={<FaXTwitter size={18} aria-hidden="true" />}
              />
              <SocialLink
                href="https://wa.me/251991439979"
                label="WhatsApp Contact"
                icon={<FiMessageCircle size={18} aria-hidden="true" />}
              />
              <SocialLink
                href="https://www.tiktok.com/@nathenaeltamirat"
                label="TikTok Profile"
                icon={<FaTiktok size={18} aria-hidden="true" />}
              />
              <SocialLink
                href="https://www.instagram.com/nathenaeltamirat"
                label="Instagram Profile"
                icon={<FaInstagram size={18} aria-hidden="true" />}
              />
            </nav>
          </div>

          {/* Portrait Frame Column (S6: Reserved 4:5 aspect ratio) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[340px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-2.5 shadow-sm">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg bg-[var(--surface-subtle)]">
                <Image
                  src="/Nathenael.jpeg"
                  alt="Nathenael Tamirat — Software Engineer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 340px, 380px"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-1.5 pt-3 pb-1 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <FiMapPin size={13} className="text-[var(--accent-ink)] shrink-0" aria-hidden="true" />
                  <span translate="no">Addis Ababa, ET</span>
                </span>
                <span className="font-mono tabular-nums" translate="no">
                  Est. 2018
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 01 · Experience Section (Ledger Architecture) */}
      <section id="experience" aria-labelledby="experience-heading" className="pt-16 sm:pt-20 scroll-mt-20">
        <SectionHeader
          index="01"
          headingId="experience-heading"
          title={t.experience.sectionTitle}
        />

        <div className="flex flex-col divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden">
          {t.experience.items.map((item, idx) => {
            const meta = experienceMetadata[idx];
            const isFirst = idx === 0;
            return (
              <ExperienceRow
                key={item.role + idx}
                role={item.role}
                company={item.company}
                locationOrType={item.locationOrType}
                duration={item.duration}
                description={item.description}
                proofLink={meta.proofLink}
                linkText={isFirst ? t.experience.visitLewi : t.experience.viewProof}
                skills={meta.skills}
              />
            );
          })}
        </div>
      </section>

      {/* 02 · Events Prepared & Community Leadership Section */}
      <section id="events" aria-labelledby="events-heading" className="pt-16 sm:pt-20 scroll-mt-20">
        <SectionHeader
          index="02"
          headingId="events-heading"
          title={t.events.sectionTitle}
          subtitle={t.events.sectionSubtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.events.items.map((event, idx) => {
            const meta = eventMetadata[idx] || eventMetadata[0];
            const isLinked = Boolean(meta.url);

            return (
              <article
                key={event.title + idx}
                className={`group relative flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 transition-[border-color,box-shadow] duration-200 ${
                  isLinked
                    ? "hover:border-[var(--accent-border)] hover:shadow-md focus-within:ring-2 focus-within:ring-[var(--focus-ring)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--surface-canvas)]"
                    : ""
                }`}
              >
                <div>
                  <div className="relative w-full aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border-subtle)] mb-4 bg-[var(--surface-subtle)]">
                    <Image
                      src={meta.image}
                      alt={meta.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className={`object-cover ${
                        isLinked ? "transition-transform duration-300 group-hover:scale-[1.03]" : ""
                      }`}
                    />
                  </div>

                  <span className="inline-flex w-fit rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                    {event.role}
                  </span>

                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-3 leading-snug">
                    {meta.url ? (
                      <a
                        href={meta.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="after:absolute after:inset-0 focus:outline-none group-hover:text-[var(--accent-ink)] transition-colors"
                      >
                        {event.title}
                      </a>
                    ) : (
                      event.title
                    )}
                  </h3>

                  <p className="text-xs font-medium text-[var(--accent-ink)] mt-1">
                    {event.subtitle}
                  </p>

                  <p className="mt-3 text-base text-[var(--text-secondary)] leading-[1.6]">
                    {event.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  {meta.url ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ink)]">
                      <span>{t.projects.visitProject}</span>
                      <FiArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {t.nav.communityEvent}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 03 · Skills & Tech Stack Section */}
      <SkillsSection />

      {/* 04 · Featured Projects Section */}
      <section id="projects" aria-labelledby="projects-heading" className="pt-16 sm:pt-20 scroll-mt-20">
        <SectionHeader
          index="04"
          headingId="projects-heading"
          title={t.projects.sectionTitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.projects.items.map((project, idx) => {
            const meta = projectMetadata[idx];
            return (
              <ProjectCard
                key={project.title + idx}
                indexNumber={String(idx + 1).padStart(2, "0")}
                title={project.title}
                url={meta.url}
                description={project.description}
                tag={project.tag}
                skills={meta.skills}
                visitLabel={t.projects.visitProject}
                internalLabel={t.nav.internalSystem}
              />
            );
          })}
        </div>
      </section>

      {/* 05 · Awards & Certifications Section */}
      <section id="awards" aria-labelledby="awards-heading" className="pt-16 sm:pt-20 scroll-mt-20">
        <SectionHeader
          index="05"
          headingId="awards-heading"
          title={t.certificates.sectionTitle}
          subtitle={t.certificates.sectionSubtitle}
        />
        <div className="flex justify-center w-full">
          <CertificateDock />
        </div>
      </section>

      {/* 06 · Frequently Asked Questions Section */}
      <FaqSection />

      {/* 07 · Connect & Contact CTA Section */}
      <section id="connect" aria-labelledby="connect-heading" className="pt-16 sm:pt-20 scroll-mt-20">
        <SectionHeader
          index="07"
          headingId="connect-heading"
          title={t.connect.sectionTitle}
        />

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              {t.connect.heading}
            </h3>
            <p className="text-base text-[var(--text-secondary)] leading-[1.6] max-w-[60ch]">
              {t.connect.description}
            </p>

            <div role="status" aria-live="polite" className="sr-only">
              {emailCopied ? t.nav.emailCopied : ""}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`mailto:${EMAIL_ADDRESS}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-on-primary)] px-5 py-2.5 text-sm font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)] w-full sm:w-auto cursor-pointer"
              >
                <FiMail size={16} aria-hidden="true" />
                <span>{t.connect.getInTouch}</span>
              </Link>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-canvas)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-[border-color,color,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)] w-full sm:w-auto cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <FiCheck size={16} className="text-[var(--accent-ink)]" aria-hidden="true" />
                    <span className="text-[var(--accent-ink)] font-semibold">{t.nav.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <FiCopy size={16} aria-hidden="true" />
                    <span>{t.nav.copyEmail}</span>
                  </>
                )}
              </button>

              <a
                href="https://t.me/nathenaeltamirat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-canvas)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-[border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)] w-full sm:w-auto cursor-pointer"
              >
                <FaTelegram size={16} aria-hidden="true" />
                <span translate="no">{t.connect.telegram}</span>
                <FiArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/nathenael-tamirat/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-canvas)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-[border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)] w-full sm:w-auto cursor-pointer"
              >
                <FaLinkedin size={16} aria-hidden="true" />
                <span translate="no">{t.connect.linkedin}</span>
                <FiArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Production Footer */}
      <footer className="mt-20 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
        <p className="font-mono tabular-nums text-center sm:text-start">
          &copy; {new Date().getFullYear()} <span translate="no">Nathenael Tamirat</span>. {t.footer.rights}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <p className="flex items-center gap-1.5">
            <span>{t.footer.craftedWith}</span>
            <span translate="no" className="font-semibold text-[var(--text-secondary)]">
              Next.js&nbsp;&amp;&nbsp;Tailwind&nbsp;CSS
            </span>
          </p>
          <a
            href="#top"
            className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-[border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)]"
          >
            <span>{t.nav.backToTop}</span>
            <FiArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-muted)] transition-[transform,color,border-color] duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] cursor-pointer"
    >
      {icon}
    </Link>
  );
}

function ProjectCard({
  indexNumber,
  title,
  url,
  description,
  tag,
  skills,
  visitLabel,
  internalLabel,
}: {
  indexNumber: string;
  title: string;
  url?: string;
  description: string;
  tag?: string;
  skills?: string[];
  visitLabel: string;
  internalLabel: string;
}) {
  const isLinked = Boolean(url);

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 transition-[border-color,box-shadow] duration-200 ${
        isLinked
          ? "hover:border-[var(--accent-border)] hover:shadow-md focus-within:ring-2 focus-within:ring-[var(--focus-ring)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--surface-canvas)]"
          : ""
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span
            aria-hidden="true"
            className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]"
          >
            {indexNumber}
          </span>
          {tag && (
            <span className="w-fit rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
              {tag}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <h3
            translate="no"
            className="text-lg font-semibold text-[var(--text-primary)] leading-snug"
          >
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 focus:outline-none group-hover:text-[var(--accent-ink)] transition-colors"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <p className="text-base text-[var(--text-secondary)] leading-[1.6]">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {skills && skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {skills.map((skill) => (
              <span
                key={skill}
                translate="no"
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
          {url ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ink)]">
              <span>{visitLabel}</span>
              <FiExternalLink size={13} aria-hidden="true" />
            </span>
          ) : (
            <span className="text-xs font-medium text-[var(--text-muted)]">
              {internalLabel}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function ExperienceRow({
  role,
  company,
  duration,
  description,
  proofLink,
  linkText,
  locationOrType,
  skills,
}: {
  role: string;
  company: string;
  duration: string;
  description: string;
  proofLink?: string;
  linkText: string;
  locationOrType?: string;
  skills?: string[];
}) {
  return (
    <article className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
      {/* Left Metadata Rail */}
      <div className="md:col-span-4 flex flex-col gap-1.5 md:border-e md:border-[var(--border-subtle)] md:pe-6">
        <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-ink)]">
          {duration}
        </span>
        <p translate="no" className="text-sm font-semibold text-[var(--text-primary)]">
          {company}
        </p>
        {locationOrType && (
          <span className="text-xs text-[var(--text-muted)]">{locationOrType}</span>
        )}
      </div>

      {/* Right Narrative Column */}
      <div className="md:col-span-8 flex flex-col gap-4">
        <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] leading-snug">
          {role}
        </h3>

        <p className="text-base text-[var(--text-secondary)] leading-[1.6] max-w-[65ch]">
          {description}
        </p>

        {skills && skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5" aria-label="Role skills">
            {skills.map((skill) => (
              <span
                key={skill}
                translate="no"
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {proofLink && (
          <div className="pt-1">
            <a
              href={proofLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] hover:underline underline-offset-4 transition-[background-color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-elevated)] w-fit cursor-pointer"
            >
              <FiExternalLink size={14} aria-hidden="true" />
              <span>{linkText}</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
