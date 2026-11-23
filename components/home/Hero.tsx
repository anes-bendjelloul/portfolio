import { Button } from "@/components/ui/Button";
import { Portrait } from "@/components/ui/Portrait";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="container-page grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10 lg:pb-24 lg:pt-24"
    >
      <div>
        <Reveal immediate>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-accent" />
            Hello, I&apos;m {profile.name}
          </p>
        </Reveal>

        <Reveal immediate delay={0.08}>
          <h1
            id="hero-title"
            className="display text-[2.9rem] sm:text-7xl lg:text-[5.4rem]"
          >
            Turning ideas into{" "}
            <span className="accent-serif text-[1.08em]">meaningful</span>{" "}
            digital experiences.
          </h1>
        </Reveal>

        <Reveal immediate delay={0.16}>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
            {profile.intro}
          </p>
        </Reveal>

        <Reveal immediate delay={0.24} className="mt-10 flex flex-wrap gap-3">
          <Button href="/projects" arrow>
            Explore my project
          </Button>
          <Button href="/contact" variant="secondary">
            Get in touch
          </Button>
        </Reveal>
      </div>

      <Reveal immediate delay={0.2} className="relative mx-auto w-full max-w-sm lg:max-w-none">
        <div
          aria-hidden
          className="absolute -right-3 top-4 h-full w-full rounded-t-[999px] rounded-b-3xl border border-accent/25"
        />
        <Portrait className="relative shadow-soft" />
        <p className="absolute -left-2 bottom-24 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold tracking-wide shadow-soft sm:-left-6">
          3rd-year CS · {profile.schoolShort}
        </p>
      </Reveal>
    </section>
  );
}
