import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { ContactCta } from "@/components/ui/ContactCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Anes: a third-year Computer Science student at ESI interested in software engineering, AI and computer vision.",
};

export default function AboutPage() {
  return (
    <>
      <AboutContent />
      <ContactCta />
    </>
  );
}
