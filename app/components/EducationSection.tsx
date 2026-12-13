"use client";

import { useLanguage } from "../context/LanguageContext";
import { headingBoxClass } from "./PageShell";

// School names stay untranslated; order matches `t.education.items`.
const schools: { name: string; url?: string }[] = [
  { name: "BITS College", url: "https://www.bitscollege.edu.et" },
  { name: "Super Holy Savior" },
  { name: "Vision Academy" },
];

/** Date pills joined by a vertical line, after the education section on dagmawibabi.com. */
export default function EducationSection() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="education-heading" className="pt-16">
      <h2 id="education-heading" className={`reveal ${headingBoxClass} mb-4 scroll-mt-24`}>{t.education.sectionTitle}</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{t.education.sectionSubtitle}</p>
      <div className="pl-10 pt-3" aria-hidden="true">
        <div className="h-7 border-l border-dashed border-zinc-900 dark:border-zinc-600" />
      </div>

      <ol>
        {t.education.items.map((item, idx) => {
          const school = schools[idx];
          return (
            <li key={school.name} className="reveal">
              <div className="w-fit rounded-full border border-zinc-300 dark:border-zinc-600 px-3 py-1 text-xs font-semibold tabular-nums text-zinc-900 dark:text-white">
                {item.period}
              </div>
              <div className="pl-10">
                <div className="w-full border-l border-zinc-300 dark:border-zinc-600 pl-5 pr-3 pt-3 pb-6 lg:w-[80%]">
                  <h3 translate="no" className="text-lg font-bold text-zinc-900 dark:text-white">
                    {school.url ? (
                      <a
                        href={school.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      >
                        {school.name}
                      </a>
                    ) : (
                      school.name
                    )}
                  </h3>
                  <p className="text-sm font-semibold text-zinc-800 dark:text-neutral-200">{item.program}</p>
                  <p className="py-1 text-sm leading-relaxed text-zinc-700 dark:text-neutral-300">{item.description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
