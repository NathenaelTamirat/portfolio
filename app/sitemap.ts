import type { MetadataRoute } from "next";
import { LANGUAGES } from "./i18n/languages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nathenaeltamirat.dev";
  const lastModified = new Date();

  const languageAlternates: Record<string, string> = {
    "x-default": baseUrl,
  };

  for (const lang of LANGUAGES) {
    languageAlternates[lang.code] =
      lang.code === "en" ? baseUrl : `${baseUrl}/?lang=${lang.code}`;
  }

  const siteImages = [
    `${baseUrl}/Nathenael.jpeg`,
    `${baseUrl}/opengraph-image`,
    `${baseUrl}/logo.png`,
    `${baseUrl}/events/gdg-bits-welcome.jpeg`,
    `${baseUrl}/events/break-the-pattern-summit.png`,
    `${baseUrl}/events/campus-developer-workshop.png`,
    `${baseUrl}/events/cursor-ai-hackathon.jpeg`,
    `${baseUrl}/events/virtual-tech-webinar.jpeg`,
    `${baseUrl}/certificates/udacity-android.png`,
    `${baseUrl}/certificates/udacity-ai.png`,
    `${baseUrl}/certificates/udacity-data-analyst.png`,
    `${baseUrl}/certificates/udacity-tech-scholarship.png`,
    `${baseUrl}/certificates/stanford-code-in-place.png`,
    `${baseUrl}/certificates/alx-professional-foundations.png`,
  ];

  return LANGUAGES.map((lang) => {
    const isDefault = lang.code === "en";
    return {
      url: isDefault ? baseUrl : `${baseUrl}/?lang=${lang.code}`,
      lastModified,
      changeFrequency: "weekly",
      priority: isDefault ? 1.0 : 0.8,
      alternates: {
        languages: languageAlternates,
      },
      ...(isDefault ? { images: siteImages } : {}),
    };
  });
}
