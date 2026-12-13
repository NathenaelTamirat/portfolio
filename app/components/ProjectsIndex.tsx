"use client";

import { useState } from "react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { GITHUB_PROFILE_URL, projects, type Project } from "../data/projects";
import PageShell, { headingBoxClass } from "./PageShell";
import ProjectCard from "./ProjectCard";

const filters = {
  all: () => true,
  deployed: (p: Project) => Boolean(p.liveUrl),
  openSource: (p: Project) => Boolean(p.sourceUrl),
  nda: (p: Project) => !p.sourceUrl,
};
type Filter = keyof typeof filters;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black";

export default function ProjectsIndex() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");

  const labels: Record<Filter, string> = {
    all: t.projects.allTitle,
    deployed: t.projects.deployed,
    openSource: t.projects.openSource,
    nda: t.projects.nda,
  };

  return (
    <PageShell>
      <Link
        href="/"
        className={`mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${focusRing}`}
      >
        <FiArrowLeft size={16} aria-hidden="true" /> {t.nav.home}
      </Link>
      <h1 className={`${headingBoxClass} mb-4`}>{t.projects.allTitle}</h1>
      <p className="mb-6 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{t.projects.allSubtitle}</p>

      <div className="mb-8 flex flex-wrap gap-x-5 gap-y-1">
        {(Object.keys(filters) as Filter[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 text-sm transition-colors cursor-pointer ${focusRing} ${
              filter === key
                ? "font-semibold text-zinc-900 dark:text-white underline decoration-emerald-500 decoration-2 underline-offset-8"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            {labels[key]}
            <span className="text-xs font-normal tabular-nums text-zinc-500">{projects.filter(filters[key]).length}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.filter(filters[filter]).map((project) => (
          <ProjectCard key={project.slug} project={project} headingLevel="h2" />
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-600 px-5 py-2 text-sm font-semibold text-zinc-900 dark:text-white transition-colors hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black ${focusRing}`}
        >
          <FaGithub size={18} aria-hidden="true" /> {t.projects.moreOnGithub} <FiArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </PageShell>
  );
}
