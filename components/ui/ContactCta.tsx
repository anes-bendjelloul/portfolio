import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="container-page pt-20 lg:pt-28"
    >
      <Reveal>
        <div className="sketch-frame flex flex-col items-start justify-between gap-8 p-7 sm:p-10 md:flex-row md:items-end lg:p-12">
          <h2
            id="cta-title"
            className="display max-w-2xl text-4xl sm:text-5xl lg:text-6xl"
          >
            Have an idea or an opportunity?{" "}
            <span className="accent-serif">Let&apos;s talk.</span>
          </h2>
          <Button href="/contact" arrow className="shrink-0">
            Contact me
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
