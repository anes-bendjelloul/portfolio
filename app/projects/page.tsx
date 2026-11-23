import type { Metadata } from "next";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { ContactCta } from "@/components/ui/ContactCta";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "ESICodeHub: an academic code-sharing platform developed within ESI to facilitate collaboration between students and professors.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectShowcase />
      <ContactCta />
    </>
  );
}
