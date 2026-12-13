export type Project = {
  slug: string;
  title: string;
  tag: string;
  role: string;
  /** One or two sentences, used on cards and in page metadata. */
  summary: string;
  overview: string[];
  features: string[];
  stack: { label: string; items: string[] }[];
  /** Short tags shown on the card. */
  skills: string[];
  image?: string;
  liveUrl?: string;
  sourceUrl?: string;
  /**
   * Index into `t.projects.items`. Set for projects featured on the home page,
   * whose title, tag and summary are translated.
   */
  featuredIndex?: number;
};

const GITHUB = "https://github.com/NathenaelTamirat";

export const GITHUB_PROFILE_URL = GITHUB;

export const projects: Project[] = [
  {
    slug: "bits-sims",
    title: "BITS Academic Management System",
    tag: "College Management System",
    role: "Full-stack developer in a team",
    summary:
      "The student information system for BITS College. It carries a semester from curriculum planning through registration, grades, and year-to-year progression.",
    overview: [
      "Running a semester involves many people: department heads plan the courses, the academic office approves them, the registrar publishes them, students register, and advisors review every registration. This system brings that whole chain into one place, with a separate portal for each role.",
      "The backend is split into five NestJS services (authentication, shared records, academic planning, registration, and progression) that share packages for types, access control, and audit logging. The frontend is a single Next.js application.",
      "I work across the stack on it: the registrar, student, advisor, and department head interfaces, the shared design system, the audit log analytics, fixes in the registration and progression services, and the Playwright end-to-end test suites.",
    ],
    features: [
      "Separate portals for students, advisors, department heads, the academic office, the registrar, and administrators",
      "Course plan authoring with an approval and publishing workflow",
      "Student registration, add/drop, and withdrawal, each with advisor review",
      "Grade records and end-of-year progression runs by cohort",
      "Management of programs, curricula, courses, batches, facilities, and academic calendars",
      "Searchable audit logs with visual analytics",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Zod"] },
      { label: "Backend", items: ["NestJS", "TypeORM", "Passport JWT"] },
      { label: "Data & infrastructure", items: ["PostgreSQL", "Docker Compose"] },
      { label: "Testing", items: ["Playwright"] },
    ],
    skills: ["Next.js", "NestJS", "PostgreSQL", "TypeScript", "Docker"],
    image: "/projects/bits-sims.jpg",
    liveUrl: "https://sims-stage.bitscollege.edu.et/login",
  },
  {
    slug: "bits-exam-bank-bot",
    title: "BITS Exam Bank Bot",
    tag: "Telegram Bot",
    role: "Sole developer",
    summary:
      "A Telegram bot that BITS College students use to share past exams and help each other study.",
    overview: [
      "Past exams are some of the best study material, but they usually end up scattered across group chats. This bot asks students a few questions about the exam they are sharing, collects the photos, and sends everything to one channel with consistent labels.",
      "The bot is deployed and running, and the exams it collects are posted to the public BITS Exam Bank channel on Telegram.",
    ],
    features: [
      "Guided submission with buttons instead of typed commands",
      "Labels for department, batch, year, course, and exam type",
      "Multiple photos in a single submission",
      "Optional remarks from the student",
    ],
    stack: [{ label: "Bot", items: ["Python", "python-telegram-bot", "Railway"] }],
    skills: ["Python", "Telegram Bot API"],
    liveUrl: "https://t.me/bitsexamBankBot",
    sourceUrl: `${GITHUB}/BITSEXAMBANKBOT`,
    featuredIndex: 6,
  },
  {
    slug: "yom-technology",
    title: "YOM Technology",
    tag: "Web App",
    role: "Lead developer",
    summary:
      "Company website for a software engineering firm, presenting its services, solutions, and technologies.",
    overview: [
      "YOM Technology is a software company that builds digital products for businesses. The site introduces the company, explains what it offers, and gives potential clients a clear way to start a project.",
      "It is a Next.js application with a dedicated services page and a shareable QR code page, so the company can hand out its site in person as easily as online.",
    ],
    features: [
      "Company, services, solutions, and technology sections",
      "Dedicated services page",
      "QR code page for sharing the site",
      "Animated interface with light and dark themes",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"] },
      { label: "Analytics", items: ["Vercel Analytics"] },
    ],
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/yom-technology.jpg",
    liveUrl: "https://yomtechsolution.com",
    featuredIndex: 0,
  },
  {
    slug: "lewi-dental-clinic",
    title: "Lewi Dental Clinic Management",
    tag: "Healthcare System",
    role: "Full-stack developer, with YOM Technology",
    summary:
      "A web-based management system that runs the daily clinical, administrative, and billing work of Lewi Speciality Dental Clinic.",
    overview: [
      "Lewi Speciality Dental Clinic needed one system for work that spans the front desk, the treatment room, and the back office. This platform connects them, so a patient's appointments, treatments, and bills stay together in one record.",
      "The backend is a Django REST API organised by clinic function, with Celery and Redis handling scheduled background work. The frontend is a Next.js dashboard used by clinic staff.",
    ],
    features: [
      "Patient records and appointment scheduling",
      "Treatment tracking",
      "Billing and inventory management",
      "Reports with charts for clinic performance",
      "Notifications, audit history, and configurable clinic settings",
      "Staff accounts with authenticated access",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Recharts"] },
      { label: "Backend", items: ["Python", "Django", "Django REST Framework", "Celery"] },
      { label: "Data & infrastructure", items: ["PostgreSQL", "Redis", "Docker"] },
    ],
    skills: ["Next.js", "Django", "PostgreSQL", "Healthcare Software", "Redis"],
    image: "/projects/lewi-dental.jpg",
    liveUrl: "https://lewidentalclinic.com/login",
    featuredIndex: 1,
  },
  {
    slug: "bits-college",
    title: "BITS College",
    tag: "Website",
    role: "Sole frontend developer",
    summary:
      "The official website of BITS College, presenting its academic programs, admissions, and news.",
    overview: [
      "This is a full rebuild of the BITS College public website. The goal was to keep the visual identity people already recognise while replacing what sits underneath with a modern, maintainable Next.js codebase.",
      "News and events come from a separate content management system, so staff can publish without a developer. Everything else is served from the application itself, which runs in Docker behind Nginx.",
    ],
    features: [
      "Pages for academics, admissions, services, and college information",
      "News and events fed by the college CMS",
      "Light and dark themes",
      "Automated visual checks for layout problems",
      "Self-hosted deployment with HTTPS",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { label: "Infrastructure", items: ["Docker", "Nginx", "Certbot", "Bun"] },
      { label: "Testing", items: ["Playwright"] },
    ],
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Docker", "Nginx"],
    image: "/projects/bits-college.jpg",
    liveUrl: "https://www.bitscollege.edu.et",
    featuredIndex: 2,
  },
  {
    slug: "sheba-extensionz",
    title: "Sheba Extensionz",
    tag: "E-commerce",
    role: "Sole developer",
    summary: "A storefront for premium hair extensions, with a full shopping flow and an admin area.",
    overview: [
      "Sheba Extensionz sells premium hair extensions. The storefront covers the path a shopper takes from browsing a category to confirming an order, and gives the shop owner an admin area to run it.",
      "It is a single-page React application. Data is kept in the browser with IndexedDB, which makes the complete shopping and admin experience usable without a backend.",
    ],
    features: [
      "Product catalogue with categories, search, and price filters",
      "Cart, wishlist, checkout, and order confirmation",
      "Customer accounts with orders and saved addresses",
      "Admin area for products, orders, customers, inventory, coupons, and banners",
    ],
    stack: [
      { label: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"] },
      { label: "State & data", items: ["Zustand", "Dexie (IndexedDB)", "React Hook Form", "Zod"] },
    ],
    skills: ["React", "TypeScript", "E-commerce", "Zustand", "Vite"],
    sourceUrl: `${GITHUB}/Sheba-Extentionz`,
    featuredIndex: 3,
  },
  {
    slug: "nahom-dental-clinic",
    title: "Nahom Dental Clinic",
    tag: "Web App",
    role: "Sole developer",
    summary: "A website and booking experience for a multi-branch dental clinic.",
    overview: [
      "Nahom Dental Clinic's site helps patients find the right branch and doctor, then book an appointment and look it up again later with a booking code.",
      "I built it in plain TypeScript without a UI framework, including the router, state handling, and view layer. Data is stored in the browser with IndexedDB.",
    ],
    features: [
      "Online booking with a code for checking an appointment",
      "Pages for services, doctors, branches, insurance, and a photo gallery",
      "Blog, testimonials, and FAQ",
      "Admin console for appointments, doctors, branches, and content",
    ],
    stack: [
      { label: "Frontend", items: ["TypeScript", "Vite", "CSS"] },
      { label: "Data", items: ["IndexedDB"] },
    ],
    skills: ["TypeScript", "Vite", "IndexedDB", "Appointment System"],
    image: "/projects/nahom-dental.jpg",
    sourceUrl: `${GITHUB}/nahom-dental-clinic`,
    featuredIndex: 4,
  },
  {
    slug: "issue-management-system",
    title: "Issue Management System",
    tag: "Web App",
    role: "Contributor in a team",
    summary:
      "A system that receives issues, works out how serious they are, and routes each one to the right team member.",
    overview: [
      "When issues arrive faster than people can sort them, the important ones get lost. This system classifies each issue as it comes in, scores its severity, and assigns it to the least busy person on the right team.",
      "It was built by a small team as a NestJS API backed by PostgreSQL. Classification uses a language model, while severity comes from a rule-based scoring engine.",
    ],
    features: [
      "Automatic classification of incoming issues",
      "Severity scoring based on configurable rules",
      "Routing to the least busy agent on a team",
      "Escalation, queues, and email notifications",
      "Attachments, audit history, and reporting",
    ],
    stack: [
      { label: "Backend", items: ["NestJS", "TypeScript", "TypeORM", "Swagger"] },
      { label: "Frontend", items: ["Next.js", "React"] },
      { label: "Data & infrastructure", items: ["PostgreSQL", "Supabase", "Docker"] },
    ],
    skills: ["NestJS", "PostgreSQL", "Workflow Automation", "System Design"],
    featuredIndex: 5,
  },
  {
    slug: "agrivoice",
    title: "AgriVoice AI",
    tag: "Agriculture",
    role: "Full-stack developer in a team of four",
    summary:
      "An Ethiopian crop-price platform that collects market reports and turns them into prices people can trust, on the web and by voice in Amharic.",
    overview: [
      "Farmers often sell without knowing what their crop is worth in the next market. AgriVoice collects price reports for crops such as teff, coffee, and maize from Adama, Addis Ababa, and Jimma, then publishes a weighted price with a confidence score.",
      "Reports come in through a public form, a portal for field agents, and a suite for cooperatives. An Amharic voice simulator shows how the same data could reach people over a phone call. It is a complete demo rather than a live telephone service.",
    ],
    features: [
      "Crop and market prices with confidence scores and trends",
      "Public dashboard with a map and live report feed",
      "PIN-based portal for field agents",
      "Administration suite for cooperatives, with exports",
      "Amharic voice menu simulator in the browser",
      "Interface in English, Amharic, and Afaan Oromoo",
    ],
    stack: [
      { label: "Frontend", items: ["React", "TypeScript", "Inertia.js", "Tailwind CSS", "Leaflet", "Recharts"] },
      { label: "Backend", items: ["PHP", "Laravel", "Laravel Fortify"] },
      { label: "Data & testing", items: ["SQLite", "Pest"] },
    ],
    skills: ["Laravel", "React", "TypeScript", "Inertia.js"],
    sourceUrl: `${GITHUB}/Agri-Voice`,
  },
  {
    slug: "melue-therapy-management",
    title: "Melue Therapy Management",
    tag: "Healthcare System",
    role: "Sole developer",
    summary:
      "A therapy management system for the Lewegene Foundation, covering student goals, sessions, assessments, and progress.",
    overview: [
      "Therapy teams record a lot of detail: goals, trials in each session, behaviour incidents, and regular assessments. Melue gives teachers, administrators, and parents one place to record and follow that work for each student.",
      "It is a TypeScript monorepo with a React application, an Express API, and shared validation between them. The project is an active MVP, and some workflows are still being completed.",
    ],
    features: [
      "Student enrollment, goals, and individual plans",
      "Session and trial logging with progress charts",
      "Assessments and behaviour incident records",
      "Scheduling, messaging, and reports",
      "Parent portal and role-based permissions",
    ],
    stack: [
      { label: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Query"] },
      { label: "Backend", items: ["Node.js", "Express", "Prisma"] },
      { label: "Data & infrastructure", items: ["PostgreSQL", "Docker Compose", "Turborepo", "GitHub Actions"] },
    ],
    skills: ["React", "Express", "Prisma", "PostgreSQL", "Turborepo"],
    sourceUrl: `${GITHUB}/Lewegene`,
  },
  {
    slug: "driving-school-management",
    title: "Driving School Management System",
    tag: "Management System",
    role: "Developer",
    summary:
      "A platform that follows driving students from registration to graduation and keeps schools in line with Ethiopian licensing rules.",
    overview: [
      "Driving schools have to prove that every student completed the required theory and practical days before sitting an exam. This system tracks that progress and moves students to the next stage only when they qualify.",
      "It combines a Ruby on Rails API with a Next.js frontend, and prepares batches of student records for submission to the licensing authority. Billing and payroll exist only as early scaffolding.",
    ],
    features: [
      "Student lifecycle from registration to graduation",
      "Daily attendance for theory and practical training",
      "Mock tests, exam booking, and results",
      "Automatic penalty period after a failed exam",
      "Batch preparation for government submission",
      "Roles for administrators, instructors, clerks, and students",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
      { label: "Backend", items: ["Ruby on Rails", "Devise JWT", "Pundit", "AASM"] },
      { label: "Data & infrastructure", items: ["PostgreSQL", "Docker", "Kamal", "GitHub Actions"] },
    ],
    skills: ["Ruby on Rails", "Next.js", "PostgreSQL", "Docker"],
    sourceUrl: `${GITHUB}/driversschoolmanagement`,
  },
  {
    slug: "audio-forge",
    title: "Audio Forge",
    tag: "Systems Programming",
    role: "Sole developer",
    summary: "An audio codec toolkit written in Rust, with a FLAC decoder built from scratch.",
    overview: [
      "Audio Forge is how I explored what happens inside an audio file. The core library reads and writes the formats directly, without wrapping an existing codec library.",
      "It is organised as a pipeline of demuxers, decoders, encoders, and muxers, so new formats can be added without changing the rest. FLAC decoding and WAV/PCM reading and writing work today. MP3 and AAC are planned.",
    ],
    features: [
      "FLAC decoder implemented from scratch",
      "WAV and PCM reading and writing at 16, 24, and 32 bits",
      "Command-line tool to decode, encode, transcode, and inspect files",
    ],
    stack: [{ label: "Core & CLI", items: ["Rust", "Clap", "Tracing"] }],
    skills: ["Rust", "CLI", "Audio Codecs"],
    sourceUrl: `${GITHUB}/Audify---AudioForge-system-`,
  },
  {
    slug: "recoil-duel",
    title: "Recoil Duel",
    tag: "Game",
    role: "Sole developer",
    summary: "A browser physics game where two guns fight in an arena and every shot throws you backward.",
    overview: [
      "In Recoil Duel you do not steer your gun. You only decide when to fire, and the recoil sends you across the arena. Timing becomes both your attack and your movement.",
      "The physics run on Matter.js with custom recoil handling on top, so the direction of each kick follows from where the barrel sits. Everything runs in the browser, with no backend.",
    ],
    features: [
      "Four guns with their own damage, recoil, and fire rate",
      "Four arena layouts",
      "Bot opponent with five difficulty levels",
      "Shield and damage power-ups",
      "Best-of-3, 5, or 7 tournament mode",
      "Adjustable gravity, recoil, and bounce",
    ],
    stack: [{ label: "Game", items: ["Next.js", "React", "TypeScript", "Matter.js", "HTML5 Canvas", "Howler.js"] }],
    skills: ["Matter.js", "TypeScript", "Next.js", "Canvas"],
    image: "/projects/recoil-duel.jpg",
    liveUrl: "https://gun-rangers-squad.vercel.app",
    sourceUrl: `${GITHUB}/Gun-Rangers-Squad`,
  },
  {
    slug: "chewata-coders",
    title: "Chewata Coders",
    tag: "Learning Game",
    role: "Sole developer",
    summary: "A browser game that teaches Python through short puzzles, streaks, and daily challenges.",
    overview: [
      "Chewata means play in Amharic. Chewata Coders turns learning Python into a series of small puzzles, with the kind of daily rhythm that makes it easy to come back.",
      "It is built entirely on the front end with plain JavaScript, split into small modules for each feature.",
    ],
    features: [
      "Python puzzles arranged into learning paths",
      "Daily and weekly challenges with bonus XP",
      "Streaks, ranks, and achievements",
      "Focus timer and timed sprints",
    ],
    stack: [{ label: "Frontend", items: ["JavaScript", "HTML5", "CSS3"] }],
    skills: ["JavaScript", "HTML5", "CSS3", "Education"],
    image: "/projects/chewata-coders.jpg",
    liveUrl: "https://code-game-drab.vercel.app",
    sourceUrl: `${GITHUB}/Code-game`,
  },
  {
    slug: "ecommerce-storefront",
    title: "E-commerce Storefront",
    tag: "E-commerce",
    role: "Sole developer",
    summary: "A Next.js storefront organised into small, independently tested feature modules.",
    overview: [
      "This storefront is an exercise in keeping a growing codebase under control. Each feature lives in its own module with its tests beside it, so changes stay local and easy to check.",
      "The shop itself covers the usual path from the home page to product pages, cart, and checkout.",
    ],
    features: [
      "Home, product, cart, and checkout pages",
      "Self-contained feature modules",
      "Unit tests kept next to the code they cover",
      "Accessible interface components",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI"] },
      { label: "Testing", items: ["Vitest", "ESLint"] },
    ],
    skills: ["Next.js", "TypeScript", "Vitest", "Radix UI"],
    sourceUrl: `${GITHUB}/E-commerce`,
  },
  {
    slug: "meme-errors",
    title: "Meme Errors",
    tag: "VS Code Extension",
    role: "Sole developer",
    summary: "A VS Code extension that plays a meme when your code has errors, and another when you fix them.",
    overview: [
      "Error messages are rarely fun. This extension watches the editor's diagnostics and reacts with a short video: one for a single error, another for many, and a reward when everything is clean again.",
      "You can point it at your own videos from the settings. It collects no analytics or telemetry.",
    ],
    features: [
      "Different reactions for one error, many errors, and infinite loops",
      "A success video when errors are resolved",
      "Custom video links in the settings",
      "Commands to close the video or trigger a test error",
    ],
    stack: [{ label: "Extension", items: ["TypeScript", "VS Code Extension API"] }],
    skills: ["TypeScript", "VS Code API"],
    sourceUrl: `${GITHUB}/vscode-meme-errors`,
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    tag: "Desktop App",
    role: "Main contributor in a team",
    summary: "A Java desktop application for managing a library's books, members, and loans.",
    overview: [
      "A team project that puts object-oriented design into practice. Librarians manage the collection and its members, while readers can request and borrow books from their own dashboard.",
      "The code separates the interface, the business rules, and database access, with dedicated error types for each kind of failure.",
    ],
    features: [
      "Book, user, and loan management",
      "Borrow requests and a personal dashboard for members",
      "Separate access for librarians and members",
      "Automated builds with Maven",
    ],
    stack: [
      { label: "Application", items: ["Java", "Java Swing"] },
      { label: "Data", items: ["PostgreSQL"] },
      { label: "Build & testing", items: ["Maven", "JUnit", "GitHub Actions"] },
    ],
    skills: ["Java", "Swing", "PostgreSQL", "Maven"],
    sourceUrl: `${GITHUB}/Library-Management-System`,
  },
];

export const featuredProjects = projects
  .filter((p) => p.featuredIndex !== undefined)
  .sort((a, b) => a.featuredIndex! - b.featuredIndex!);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
