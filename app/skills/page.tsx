import type { Metadata } from "next";
import { SkillsGrid } from "@/components/skills/SkillsGrid";
import { ContactCta } from "@/components/ui/ContactCta";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Programming languages, frontend and backend technologies, AI and computer vision tools, and everyday developer tools used by Anes.",
};

export default function SkillsPage() {
  return (
    <>
      <SkillsGrid />
      <ContactCta />
    </>
  );
}
