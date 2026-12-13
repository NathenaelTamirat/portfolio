"use client";

import { useEffect, useState } from "react";
import { FiEye } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

// The site has no backend, so the total lives in a free public counter
// (https://abacus.jasoncameron.dev) under a random key that names neither the site nor its owner.
const COUNTER = "79df8c06cef87225f1408519/views";
const SESSION_KEY = "portfolio_view_counted";

async function fetchViews(): Promise<number> {
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const count = process.env.NODE_ENV === "production" && !isLocal && !sessionStorage.getItem(SESSION_KEY);

  const response = await fetch(`https://abacus.jasoncameron.dev/${count ? "hit" : "get"}/${COUNTER}`, {
    referrerPolicy: "no-referrer",
  });
  if (response.status === 404) return 0; // nobody has been counted yet
  if (!response.ok) throw new Error(`Counter responded ${response.status}`);

  const { value } = await response.json();
  if (typeof value !== "number") throw new Error("Counter returned no value");
  // Count each browser session once, so refreshes do not inflate the total
  if (count) sessionStorage.setItem(SESSION_KEY, "1");
  return value;
}

export function ViewCount() {
  const { t, language } = useLanguage();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchViews()
      .then((value) => {
        if (!cancelled) setViews(value);
      })
      .catch(() => {
        // Counter unavailable: show nothing rather than a wrong number
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (views === null) return null;

  const formatted = new Intl.NumberFormat(language).format(views);
  return (
    <div
      title={`${formatted} ${t.nav.views}`}
      className="flex items-center gap-1.5 px-2 text-xs tabular-nums text-zinc-600 dark:text-zinc-400"
    >
      <FiEye className="h-4 w-4" aria-hidden="true" />
      {formatted}
      <span className="sr-only">{t.nav.views}</span>
    </div>
  );
}
