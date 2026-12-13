"use client";

import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import type { Project } from "../data/projects";
import PageShell from "./PageShell";
import ProjectTags from "./ProjectTags";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black";
const subheadingClass = "mb-4 text-lg font-bold text-zinc-900 dark:text-white";

export default function ProjectDetail({
  project,
  previous,
  next,
}: {
  project: Project;
  previous: { slug: string; title: string };
  next: { slug: string; title: string };
}) {
  const { t } = useLanguage();
  const translated = project.featuredIndex !== undefined ? t.projects.items[project.featuredIndex] : undefined;

  return (
    <PageShell>
      <Link
        href="/projects"
        className={`mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${focusRing}`}
      >
        <FiArrowLeft size={16} aria-hidden="true" /> {t.projects.backToProjects}
      </Link>

      <article>
        <header className="flex flex-col gap-4">
          <ProjectTags project={project} category={translated?.tag ?? project.tag} />
          <h1 translate="no" className="text-3xl sm:text-4xl font-bold tracking-tight text-balance text-zinc-900 dark:text-white">
            {translated?.title ?? project.title}
          </h1>
          <p lang="en" className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.summary}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold text-zinc-900 dark:text-white">{t.projects.role}:</span>{" "}
            <span lang="en">{project.role}</span>
          </p>
          {(project.liveUrl || project.sourceUrl) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-none bg-emerald-700 hover:bg-emerald-800 text-white dark:text-black dark:bg-emerald-400 dark:hover:bg-emerald-300 px-5 py-2.5 text-sm font-semibold transition-colors ${focusRing}`}
                >
                  <FiExternalLink size={16} aria-hidden="true" /> {t.projects.liveSite}
                </a>
              )}
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-none border border-zinc-300 dark:border-zinc-700 hover:border-emerald-500/50 px-5 py-2.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200 transition-colors ${focusRing}`}
                >
                  <FaGithub size={16} aria-hidden="true" /> {t.projects.sourceCode}
                </a>
              )}
            </div>
          )}
        </header>

        {project.image && (
          <div className="mt-10 overflow-hidden border border-zinc-200 dark:border-zinc-800">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={1280}
              height={800}
              priority
              sizes="(max-width: 896px) 96vw, 848px"
              className="h-auto w-full"
            />
          </div>
        )}

        <section aria-labelledby="overview" className="mt-12">
          <h2 id="overview" className={subheadingClass}>{t.projects.overview}</h2>
          <div lang="en" className="flex max-w-[68ch] flex-col gap-4 text-[15px] sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="features" className="mt-12">
          <h2 id="features" className={subheadingClass}>{t.projects.keyFeatures}</h2>
          <ul lang="en" className="grid max-w-[68ch] list-disc gap-2.5 pl-5 text-[15px] leading-relaxed text-zinc-700 marker:text-emerald-500 dark:text-zinc-300">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stack" className="mt-12">
          <h2 id="stack" className={subheadingClass}>{t.projects.techStack}</h2>
          <dl lang="en" className="border-t border-zinc-200 dark:border-zinc-800">
            {project.stack.map((group) => (
              <div key={group.label} className="flex flex-col gap-2.5 border-b border-zinc-200 dark:border-zinc-800 py-4 sm:flex-row sm:items-center sm:gap-6">
                <dt className="shrink-0 text-sm font-semibold text-zinc-900 dark:text-white sm:w-48">{group.label}</dt>
                <dd translate="no" className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </article>

      <nav aria-label={t.projects.allTitle} className="mt-14 flex items-start justify-between gap-6 border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        <Link href={`/projects/${previous.slug}`} translate="no" className={`inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${focusRing}`}>
          <FiArrowLeft size={16} aria-hidden="true" className="shrink-0" /> {previous.title}
        </Link>
        <Link href={`/projects/${next.slug}`} translate="no" className={`inline-flex min-h-[44px] items-center gap-2 text-right transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${focusRing}`}>
          {next.title} <FiArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </Link>
      </nav>
    </PageShell>
  );
}
