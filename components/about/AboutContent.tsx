import { Portrait } from "@/components/ui/Portrait";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { identityLabels, profile } from "@/data/profile";

const details = [
  {
    title: "Academic background",
    text: `I'm a third-year Computer Science student at the ${profile.school}, building a solid foundation in algorithms, programming and software design.`,
  },
  {
    title: "Software engineering & AI",
    text: "I'm drawn to well-structured software and to artificial intelligence, especially computer vision, where code meets the real world.",
  },
  {
    title: "How I learn",
    text: "I learn by building: breaking a problem into small steps, trying things, reading the docs, and refining until the solution is clear and clean.",
  },
];

export function AboutContent() {
  return (
    <>
      <section className="container-page grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:pb-24 lg:pt-20">
        <Reveal immediate className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            aria-hidden
            className="absolute -right-3 top-3 h-full w-full rotate-2 rounded-3xl border-2 border-ink shadow-outline"
          />
          <Portrait variant="tall" className="relative border border-ink shadow-lift" />
        </Reveal>

        <div>
          <SectionHeading as="h1" title="About Me" immediate />

          <Reveal immediate delay={0.12} className="mt-8 space-y-5 text-lg leading-8 text-muted">
            <p>
              I&apos;m {profile.name}, a {profile.role.toLowerCase()} at{" "}
              {profile.schoolShort} with a passion for creating meaningful
              digital experiences. I care about clean, readable code and about
              interfaces that are simple to use.
            </p>
            <p>
              I&apos;m motivated by challenges and by what technology makes
              possible, especially when it helps solve real-world problems.
            </p>
          </Reveal>

          <Reveal immediate delay={0.2} className="mt-10">
            <p className="eyebrow mb-4">Core identity</p>
            <ul className="flex flex-wrap gap-3">
              {identityLabels.map((label, i) => (
                <li
                  key={label}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                    i < 2
                      ? "border border-ink bg-transparent"
                      : "bg-surface shadow-soft"
                  }`}
                >
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        aria-label="More about me"
        className="border-y border-ink/15 bg-surface"
      >
        <div className="container-page grid gap-10 py-16 md:grid-cols-3 md:gap-12 lg:py-20">
          {details.map(({ title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 0.08}
              className="sketch-frame sketch-frame-hover p-6"
            >
              <p className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em]">
                {title}
              </h2>
              <p className="mt-3 leading-7 text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
