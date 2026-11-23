import { Hero } from "@/components/home/Hero";
import { Interests } from "@/components/home/Interests";
import { ContactCta } from "@/components/ui/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Interests />
      <ContactCta />
    </>
  );
}
