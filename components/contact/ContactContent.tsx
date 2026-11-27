import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github, icon: GithubIcon },
  { label: "LinkedIn", value: profile.linkedin.replace("https://www.", "").replace(/\/$/, ""), href: profile.linkedin, icon: LinkedinIcon },
];

export function ContactContent() {
  return (
    <div className="container-page grid gap-14 pb-8 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:pt-20">
      <div>
        <SectionHeading
          as="h1"
          immediate
          title={
            <>
              Let&apos;s build something <span className="accent-serif">together</span>.
            </>
          }
        />
        <Reveal immediate delay={0.1}>
          <p className="mt-8 max-w-md text-lg leading-8 text-muted">
            Whether it&apos;s a project idea, an opportunity or just a question about
            software and AI, I&apos;d love to hear from you.
          </p>

          <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/25">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-5"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-surface shadow-soft transition-all group-hover:-translate-y-0.5 group-hover:bg-accent group-hover:text-white group-hover:shadow-outline">
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal immediate delay={0.15}>
        <ContactForm />
      </Reveal>
    </div>
  );
}
