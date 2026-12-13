import type { Metadata } from "next";
import ProjectsIndex from "../components/ProjectsIndex";

const description =
  "Every project by Nathenael Tamirat: college and clinic management systems, websites, games, and developer tools, with features and tech stack for each.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects | Nathenael Tamirat", description, url: "/projects", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "Projects | Nathenael Tamirat", description, images: ["/twitter-image"] },
};

export default function ProjectsPage() {
  return <ProjectsIndex />;
}
