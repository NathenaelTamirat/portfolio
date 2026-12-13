import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "../../components/ProjectDetail";
import { getProject, projects } from "../../data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} | Nathenael Tamirat`;
  const url = `/projects/${slug}`;
  const image = project.image ?? "/opengraph-image";
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description: project.summary, url, images: [image] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const neighbour = (offset: number) => {
    const { slug, title } = projects[(index + offset + projects.length) % projects.length];
    return { slug, title };
  };

  return <ProjectDetail project={projects[index]} previous={neighbour(-1)} next={neighbour(1)} />;
}
