import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { HeaderControls } from "./components/HeaderControls";
import { LanguageProvider } from "./context/LanguageContext";
import { translations } from "./i18n/translations";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nathenaeltamirat.dev";

// Rule 55 & 132: Respect safe areas and match browser theme color
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const metaTitle = "Nathenael Tamirat | Software Engineer & Full-Stack Developer";
const metaDescription =
  "Nathenael Tamirat is a full-stack software engineer in Addis Ababa building clinical healthcare systems, production web apps, and cloud platforms since 2018.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: metaTitle,
    template: "%s | Nathenael Tamirat",
  },
  description: metaDescription,
  applicationName: "Nathenael Tamirat Portfolio",
  category: "Technology",
  classification: "Software Engineering Portfolio",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Nathenael Tamirat",
    "Nathenael Tamirat Bizuneh",
    "Nati Tamirat",
    "Software Engineer",
    "Full-Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Freelance Software Developer",
    "Teaching Assistant",
    "Object-Oriented Programming",
    "OOP",
    "TypeScript",
    "JavaScript",
    "Rust",
    "SQL",
    "React",
    "Next.js",
    "React Native",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Node.js",
    "Hono",
    "Express",
    "NestJS",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Supabase",
    "Prisma",
    "Docker",
    "GitHub Actions",
    "AWS",
    "Google Cloud Platform",
    "GCP",
    "Vercel",
    "VPS",
    "CI/CD",
    "iOS App Store",
    "Google Play Store",
    "TestFlight",
    "Lewi Speciality Dental Clinic",
    "Lewi Dental Clinic Management",
    "Mentor Knowledge Solutions PLC",
    "GDG on Campus BITS College",
    "Google Developer Groups",
    "BITS College",
    "Tamirat Bizuneh Legal Service",
    "YOM Technology",
    "Sheba Extensionz",
    "Nahom Dental Clinic",
    "Issue Management System",
    "Break The Pattern Tech Summit",
    "Cursor AI Hackathon Ethiopia",
    "Stanford Code in Place",
    "ALX Africa",
    "Udacity",
    "Clinical Management Systems",
    "Healthcare Software",
    "Addis Ababa",
    "Ethiopia",
    "Amharic",
    "English",
  ],
  authors: [{ name: "Nathenael Tamirat", url: "https://github.com/NathenaelTamirat" }],
  creator: "Nathenael Tamirat",
  publisher: "Nathenael Tamirat",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en": "/",
      "zh": "/?lang=zh",
      "hi": "/?lang=hi",
      "es": "/?lang=es",
      "de": "/?lang=de",
      "fr": "/?lang=fr",
      "ja": "/?lang=ja",
      "ru": "/?lang=ru",
      "pt": "/?lang=pt",
      "ko": "/?lang=ko",
      "am": "/?lang=am",
      "x-default": "/",
    },
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "profile",
    firstName: "Nathenael",
    lastName: "Tamirat",
    username: "NathenaelTamirat",
    locale: "en_US",
    alternateLocale: [
      "zh_CN",
      "hi_IN",
      "es_ES",
      "de_DE",
      "fr_FR",
      "ja_JP",
      "ru_RU",
      "pt_BR",
      "ko_KR",
      "am_ET",
    ],
    url: baseUrl,
    siteName: "Nathenael Tamirat",
    title: metaTitle,
    description: metaDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nathenael Tamirat — Software Engineer & Full-Stack Developer",
      },
      {
        url: "/Nathenael.jpeg",
        width: 1024,
        height: 1281,
        alt: "Nathenael Tamirat — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDescription,
    site: "@Nathenaeltamira",
    creator: "@Nathenaeltamira",
    images: ["/twitter-image"],
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${baseUrl}/#profilepage`,
      url: baseUrl,
      name: metaTitle,
      description: metaDescription,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
      },
      mainEntity: {
        "@id": `${baseUrl}/#person`,
      },
      significantLink: [
        "https://github.com/NathenaelTamirat",
        "https://www.linkedin.com/in/nathenael-tamirat/",
        "https://yomtechsolution.com",
        "https://lewidentalclinic.com/login",
        "https://www.bitscollege.edu.et",
      ],
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: "Nathenael Tamirat",
      givenName: "Nathenael",
      familyName: "Tamirat",
      alternateName: ["Nathenael Tamirat Bizuneh", "Nati Tamirat"],
      jobTitle: "Software Engineer & Full-Stack Developer",
      description: `${translations.en.hero.bioP1} ${translations.en.hero.bioP2}`,
      url: baseUrl,
      mainEntityOfPage: {
        "@id": `${baseUrl}/#profilepage`,
      },
      image: {
        "@type": "ImageObject",
        url: `${baseUrl}/Nathenael.jpeg`,
        width: 1024,
        height: 1281,
        caption: "Nathenael Tamirat — Software Engineer",
      },
      email: "mailto:nathenaeltamiratbizuneh@gmail.com",
      telephone: "+251991439979",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Addis Ababa",
        addressCountry: "ET",
      },
      homeLocation: {
        "@type": "Place",
        name: "Addis Ababa, Ethiopia",
      },
      seeks: {
        "@type": "Demand",
        name: "Full-stack software engineering positions, freelance client projects, and technical partnerships",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "nathenaeltamiratbizuneh@gmail.com",
        telephone: "+251991439979",
        contactType: "technical inquiries",
        availableLanguage: ["English", "Amharic"],
      },
      sameAs: [
        "https://github.com/NathenaelTamirat",
        "https://www.linkedin.com/in/nathenael-tamirat/",
        "https://x.com/Nathenaeltamira",
        "https://www.reddit.com/user/nathenaeltamirat/",
        "https://t.me/nathenaeltamirat",
        "https://www.tiktok.com/@nathenaeltamirat",
        "https://www.instagram.com/nathenaeltamirat",
      ],
      knowsLanguage: [
        {
          "@type": "Language",
          name: "Amharic",
          alternateName: "am",
        },
        {
          "@type": "Language",
          name: "English",
          alternateName: "en",
        },
      ],
      worksFor: [
        {
          "@type": "MedicalOrganization",
          name: "Lewi Speciality Dental Clinic",
          url: "https://lewidentalclinic.com",
        },
        {
          "@type": "Organization",
          name: "Mentor Knowledge Solutions PLC",
        },
        {
          "@type": "EducationalOrganization",
          name: "BITS College",
          url: "https://www.bitscollege.edu.et",
        },
        {
          "@type": "Organization",
          name: "Tamirat Bizuneh Legal Service",
        },
      ],
      memberOf: {
        "@type": "Organization",
        name: "Google Developer Groups on Campus — BITS College",
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Stanford University Code in Place",
          url: "https://codeinplace.stanford.edu",
        },
        {
          "@type": "EducationalOrganization",
          name: "ALX Africa",
          url: "https://www.alxafrica.com",
        },
        {
          "@type": "EducationalOrganization",
          name: "Udacity",
          url: "https://www.udacity.com",
        },
        {
          "@type": "EducationalOrganization",
          name: "BITS College",
          url: "https://www.bitscollege.edu.et",
        },
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "GDG on Campus Core Team 2025–2026 — Certificate of Participation",
          credentialCategory: "certificate",
          url: `${baseUrl}/certificates/gdg-on-campus-bits.jpeg`,
          recognizedBy: { "@type": "Organization", name: "Google Developer Group on Campus — BITS College" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Android Developer Fundamentals",
          credentialCategory: "certificate",
          url: "https://www.udacity.com/certificate/e/284fd838-0d6e-11f0-b8d4-3bb125f78943",
          recognizedBy: { "@type": "Organization", name: "Udacity" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Artificial Intelligence",
          credentialCategory: "certificate",
          url: "https://www.udacity.com/certificate/e/6c3de1ca-12d7-11f0-b448-43b9926fad29",
          recognizedBy: { "@type": "Organization", name: "Udacity" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Data Analysis Fundamentals",
          credentialCategory: "certificate",
          url: "https://www.udacity.com/certificate/e/546eec08-1c80-11f0-9ff0-7f21adfdda5b",
          recognizedBy: { "@type": "Organization", name: "Udacity" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Programming Fundamentals",
          credentialCategory: "certificate",
          url: "https://www.udacity.com/certificate/e/cfbb5a40-03b2-11f0-aee9-57e6f6f42d1e",
          recognizedBy: { "@type": "Organization", name: "Udacity" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Code in Place",
          credentialCategory: "certificate",
          url: "https://codeinplace.stanford.edu/cip5/certificate/p1oxia",
          recognizedBy: { "@type": "EducationalOrganization", name: "Stanford University" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "ALX - Professional Foundation",
          credentialCategory: "certificate",
          url: "https://savanna.alxafrica.com/certificates/7pLMPxrseN",
          recognizedBy: { "@type": "EducationalOrganization", name: "ALX Africa" },
        },
      ],
      hasOccupation: [
        {
          "@type": "Occupation",
          name: "Freelance Software Developer",
          occupationalCategory: "15-1252.00",
          occupationLocation: { "@type": "City", name: "Addis Ababa" },
          skills: "Clinical Management, Web Application, React, TypeScript, Tailwind CSS",
        },
        {
          "@type": "Occupation",
          name: "Software Engineer",
          occupationalCategory: "15-1252.00",
          occupationLocation: { "@type": "City", name: "Addis Ababa" },
          skills:
            "TypeScript, JavaScript, Rust, SQL, React, Next.js, React Native, Tailwind CSS, Node.js, Hono, Express, NestJS, PostgreSQL, MongoDB, Redis, Supabase, Prisma, Docker, GitHub Actions, AWS, GCP, Vercel, VPS, CI/CD",
        },
        {
          "@type": "Occupation",
          name: "Teaching Assistant — Object-Oriented Programming (OOP) Lab",
          skills: "Object-Oriented Programming (OOP), Lab Instruction, Mentoring, Debugging",
        },
        {
          "@type": "Occupation",
          name: "Technical Lead — GDG on Campus BITS College",
          occupationLocation: { "@type": "City", name: "Addis Ababa" },
          skills: "Team Leadership, Software Development, Community Building",
        },
        {
          "@type": "Occupation",
          name: "Frontend Developer",
          occupationLocation: { "@type": "City", name: "Addis Ababa" },
          skills: "React, Tailwind CSS, TypeScript, HTML5, JavaScript",
        },
      ],
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Web Development",
        "Object-Oriented Programming (OOP)",
        "TypeScript",
        "JavaScript",
        "Rust",
        "SQL",
        "React",
        "Next.js",
        "React Native",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "Node.js",
        "Hono",
        "Express",
        "NestJS",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Supabase",
        "Prisma",
        "Docker",
        "GitHub Actions",
        "AWS",
        "Google Cloud Platform (GCP)",
        "Vercel",
        "VPS Deployment",
        "CI/CD Pipelines",
        "iOS App Store Deployment",
        "Google Play Store Deployment",
        "TestFlight Beta Distribution",
        "Clinical Management Systems",
        "Healthcare Software",
        "E-commerce",
        "Issue Tracking",
        "Workflow Automation",
        "System Architecture",
        "Technical Leadership & Mentorship",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Nathenael Tamirat Portfolio",
      description: metaDescription,
      inLanguage: ["en", "zh", "hi", "es", "de", "fr", "ja", "ru", "pt", "ko", "am"],
      publisher: {
        "@id": `${baseUrl}/#person`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${baseUrl}/#projects`,
      name: translations.en.projects.sectionTitle,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "WebApplication",
            name: translations.en.projects.items[0].title,
            applicationCategory: translations.en.projects.items[0].tag,
            description: translations.en.projects.items[0].description,
            url: "https://yomtechsolution.com",
            author: { "@id": `${baseUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "WebApplication",
            name: translations.en.projects.items[1].title,
            applicationCategory: translations.en.projects.items[1].tag,
            description: translations.en.projects.items[1].description,
            url: "https://lewidentalclinic.com/login",
            author: { "@id": `${baseUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "WebSite",
            name: translations.en.projects.items[2].title,
            description: translations.en.projects.items[2].description,
            url: "https://www.bitscollege.edu.et",
            author: { "@id": `${baseUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "WebApplication",
            name: translations.en.projects.items[3].title,
            applicationCategory: translations.en.projects.items[3].tag,
            description: translations.en.projects.items[3].description,
            url: `${baseUrl}/projects/sheba-extensionz`,
            author: { "@id": `${baseUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "WebApplication",
            name: translations.en.projects.items[4].title,
            applicationCategory: translations.en.projects.items[4].tag,
            description: translations.en.projects.items[4].description,
            url: `${baseUrl}/projects/nahom-dental-clinic`,
            author: { "@id": `${baseUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "SoftwareApplication",
            name: translations.en.projects.items[5].title,
            applicationCategory: translations.en.projects.items[5].tag,
            description: translations.en.projects.items[5].description,
            author: { "@id": `${baseUrl}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "SoftwareApplication",
            name: translations.en.projects.items[6].title,
            applicationCategory: translations.en.projects.items[6].tag,
            description: translations.en.projects.items[6].description,
            url: "https://t.me/bitsexamBankBot",
            author: { "@id": `${baseUrl}/#person` },
          },
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${baseUrl}/#events`,
      name: translations.en.events.sectionTitle,
      itemListElement: translations.en.events.items.map((event, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Event",
          name: event.title,
          description: `${event.role} — ${event.subtitle}. ${event.description}`,
          organizer: { "@id": `${baseUrl}/#person` },
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: baseUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${baseUrl}/#faq`,
      url: baseUrl,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
      },
      mainEntity: translations.en.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="rB6BU0_vUxyflGxBNZiPLoCBpwTmbJ9q0-K0r8Jvz40" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
      </head>
      <body
        className="font-sans antialiased bg-white text-zinc-900 selection:bg-emerald-500/30 selection:text-emerald-800 dark:bg-black dark:text-white dark:selection:text-emerald-200 min-h-screen"
      >
        {/* Rule 80: Skip to Content Link for Accessibility (WAI-ARIA Pattern) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 rounded bg-emerald-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black"
        >
          Skip to Content
        </a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <HeaderControls />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
