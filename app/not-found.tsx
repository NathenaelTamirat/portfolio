"use client";

import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import PageShell from "./components/PageShell";
import { useLanguage } from "./context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <PageShell>
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">404</h1>
      <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">{t.nav.notFound}</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        <FiArrowLeft size={16} aria-hidden="true" /> {t.nav.home}
      </Link>
    </PageShell>
  );
}
