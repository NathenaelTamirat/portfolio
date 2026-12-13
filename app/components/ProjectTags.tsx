"use client";

import { useLanguage } from "../context/LanguageContext";
import type { Project } from "../data/projects";

const tagClass =
  "inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400";

/** Category plus two status tags: a live link means deployed, a public repository means open source. */
export default function ProjectTags({ project, category }: { project: Project; category: string }) {
  const { t, language } = useLanguage();
  const deployed = Boolean(project.liveUrl);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="rounded-full bg-zinc-200 dark:bg-zinc-900 px-3 py-1 text-xs text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-800 font-medium">
        {category}
      </span>
      <span lang={language} className={tagClass}>
        <span aria-hidden="true" className={`size-1.5 rounded-full ${deployed ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600"}`} />
        {deployed ? t.projects.deployed : t.projects.notDeployed}
      </span>
      <span lang={language} className={tagClass}>
        {project.sourceUrl ? t.projects.openSource : t.projects.nda}
      </span>
    </div>
  );
}
