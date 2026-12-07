import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailContent } from "@/components/projects/project-detail-content";
import { pageMetadata } from "@/lib/page-metadata";
import { getProjectBySlug, getProjectPath, projectSlugs } from "@/lib/projects";
import { en } from "@/i18n/en";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const item = en.projects.items[project.id];

  return pageMetadata(getProjectPath(project.id), item.detail.overview, project.name);
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent meta={project} />;
}
