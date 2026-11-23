import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Anes about projects, opportunities or questions.",
};

export default function ContactPage() {
  return <ContactContent />;
}
