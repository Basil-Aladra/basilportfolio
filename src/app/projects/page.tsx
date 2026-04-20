import { Metadata } from "next";
import { ProjectsArchive } from "@/components/sections/ProjectsArchive";

export const metadata: Metadata = {
  title: "All Projects | Basil Adra",
  description: "Explore my complete archive of design and development work—from concept to launch.",
};

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
