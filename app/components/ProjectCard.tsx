"use client";

import Link from "next/link";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import type { Project } from "../data/projects";
import ProjectTags from "./ProjectTags";

/** The whole card opens the project page; the live-site link sits above it. */
export default function ProjectCard({ project, headingLevel: Heading = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const { t } = useLanguage();
  const translated = project.featuredIndex !== undefined ? t.projects.items[project.featuredIndex] : undefined;
  const { title, tag, description } = translated ?? { ...project, description: project.summary };

  return (
    <article
      lang={translated ? undefined : "en"}
      className="reveal group relative flex h-full flex-col justify-between rounded-none border border-zinc-200 dark:border-zinc-800 bg-transparent p-4 sm:p-6 transition-[border-color,box-shadow] duration-200 hover:border-emerald-500/30 hover:shadow-lg focus-within:border-emerald-500/50"
    >
      <div className="flex flex-col gap-4">
        <ProjectTags project={project} category={tag} />
        <div className="flex flex-col">
          <Heading translate="no" className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-emerald-500"
            >
              {title}
            </Link>
          </Heading>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <ul className="flex flex-wrap gap-1.5" aria-label={t.projects.techStack}>
          {project.skills.map((skill) => (
            <li
              key={skill}
              translate="no"
              className="rounded-full bg-zinc-100 dark:bg-zinc-900/80 px-2.5 py-0.5 text-[11px] text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800"
            >
              {skill}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span aria-hidden="true" className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            {t.projects.viewDetails} <FiArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.projects.visitProject}: ${title}`}
              className="relative z-10 flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 w-fit border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 rounded-none transition-colors duration-150 hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <FiExternalLink size={14} aria-hidden="true" /> {t.projects.visitProject}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
