import { Reveal } from "@/components/ui/Reveal";
import { interests } from "@/data/profile";

export function Interests() {
  return (
    <section
      aria-labelledby="interests-title"
      className="border-y border-line bg-surface"
    >
      <div className="container-page grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28">
        <Reveal>
          <p className="eyebrow mb-4">Interests</p>
          <h2
            id="interests-title"
            className="display text-3xl sm:text-4xl lg:text-5xl"
          >
            What keeps me <span className="accent-serif">curious</span>.
          </h2>
          <div aria-hidden className="mt-5 h-1 w-16 rounded-full bg-accent" />
        </Reveal>

        <ol className="divide-y divide-line border-y border-line">
          {interests.map(({ title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.05}>
                <div className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-1 py-6 sm:grid-cols-[auto_1fr_1.1fr]">
                  <span className="font-mono text-xs text-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent sm:text-2xl">
                    {title}
                  </h3>
                  <p className="col-start-2 text-sm leading-6 text-muted sm:col-start-3">
                    {text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
