import {
  ArrowUpRight,
  ChartNoAxesCombined,
  FileUp,
  MessageSquareText,
  MessagesSquare,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ScreenshotFrame } from "./ScreenshotFrame";
import { project, type ProjectFeature } from "@/data/project";

const featureIcons: Record<ProjectFeature["icon"], typeof FileUp> = {
  submit: FileUp,
  plagiarism: ScanSearch,
  ai: Sparkles,
  feedback: MessageSquareText,
  forum: MessagesSquare,
  insights: ChartNoAxesCombined,
};

const meta = [
  { label: "Context", value: project.context },
  { label: "Type", value: project.type },
  { label: "My role", value: project.role },
];

export function ProjectShowcase() {
  const { landing, analytics } = project.screenshots;

  return (
    <>
      <section
        aria-labelledby="project-title"
        className="container-page pb-16 pt-12 lg:pb-24 lg:pt-20"
      >
        <Reveal immediate>
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-accent" />
            Featured project
          </p>
          <h1
            id="project-title"
            className="display text-[3.2rem] sm:text-8xl lg:text-[8.5rem]"
          >
            ESICode<span className="accent-serif ml-[0.04em]">Hub</span>
          </h1>
          <div aria-hidden className="mt-6 h-1 w-16 rounded-full bg-accent" />
        </Reveal>

        <Reveal immediate delay={0.1}>
          <p className="mt-8 max-w-2xl text-xl leading-9 text-muted">
            {project.description}
          </p>
          {(project.repoUrl || project.liveUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  View live <ArrowUpRight aria-hidden className="size-4" />
                </Button>
              )}
              {project.repoUrl && (
                <Button
                  href={project.repoUrl}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="size-4" /> Source code
                </Button>
              )}
            </div>
          )}
        </Reveal>

        <Reveal immediate delay={0.18}>
          <dl className="mt-14 grid gap-6 border-y border-line py-6 sm:grid-cols-3 sm:gap-10">
            {meta.map(({ label, value }) => (
              <div key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd className="mt-2 font-medium leading-6">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <ScreenshotFrame screenshot={landing} priority />
        </Reveal>
      </section>

      <section
        aria-labelledby="problem-title"
        className="border-y border-line bg-surface"
      >
        <div className="container-page grid gap-8 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28">
          <Reveal>
            <p className="eyebrow">The problem</p>
          </Reveal>
          <Reveal>
            <h2
              id="problem-title"
              className="display text-3xl sm:text-4xl lg:text-5xl"
            >
              {project.problem.title}
            </h2>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-muted">
              {project.problem.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="features-title"
        className="container-page py-20 lg:py-28"
      >
        <Reveal>
          <p className="eyebrow mb-4">Main features</p>
          <h2
            id="features-title"
            className="display max-w-2xl text-3xl sm:text-4xl lg:text-5xl"
          >
            Everything around a <span className="accent-serif">submission</span>.
          </h2>
        </Reveal>

        <ul className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {project.features.map(({ title, description, icon }, i) => {
            const Icon = featureIcons[icon];
            return (
              <li
                key={title}
                className="group border-b border-r border-line bg-surface/60 transition-colors hover:bg-surface"
              >
                <Reveal delay={(i % 3) * 0.06} className="h-full p-7 lg:p-8">
                  <div className="flex items-center justify-between">
                    <Icon
                      aria-hidden
                      className="size-6 text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                    <span className="font-mono text-xs text-subtle">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        aria-labelledby="contribution-title"
        className="bg-accent text-white"
      >
        <div className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <Reveal>
            <p className="eyebrow !text-white/60">My contribution</p>
            <h2
              id="contribution-title"
              className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl"
            >
              Frontend and UI/UX, <span className="font-serif font-normal italic">as part of a team.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/75">
              {project.contribution.summary}
            </p>
            <ul className="mt-8 space-y-3 text-white/90">
              {project.contribution.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-white/50" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow !text-white/60">Technologies used</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white hover:text-accent"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="screens-title"
        className="container-page py-20 lg:py-28"
      >
        <Reveal>
          <p className="eyebrow mb-4">Screens</p>
          <h2
            id="screens-title"
            className="display text-3xl sm:text-4xl lg:text-5xl"
          >
            A closer <span className="accent-serif">look</span>.
          </h2>
        </Reveal>
        <div className="mt-12">
          <Reveal>
            <ScreenshotFrame screenshot={analytics} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
