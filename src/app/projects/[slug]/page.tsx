import { projectsData } from "@/lib/projectsData";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ProjectCaseStudy } from "@/components/sections/ProjectCaseStudy";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.id === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Basil Adra`,
    description: project.shortDesc,
  };
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.id,
  }));
}

export default async function ProjectDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projectIndex = projectsData.findIndex((p) => p.id === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projectsData[projectIndex];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  // Map to the shape expected by ProjectCaseStudy
  const caseStudyProject = {
    ...project,
    image: project.mainImage,
  };

  const nextCaseStudy = {
    ...nextProject,
    image: nextProject.mainImage,
  };

  return <ProjectCaseStudy project={caseStudyProject} nextProject={nextCaseStudy} />;
}
