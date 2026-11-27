import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  as?: "h1" | "h2";
  immediate?: boolean;
};

// Large heading with the short underline accent taken from the reference design.
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  immediate = false,
}: SectionHeadingProps) {
  return (
    <Reveal immediate={immediate}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag
        className={`display ${
          Tag === "h1"
            ? "text-5xl sm:text-6xl lg:text-7xl"
            : "text-3xl sm:text-4xl lg:text-5xl"
        }`}
      >
        {title}
      </Tag>
      <div
        aria-hidden
        className="mt-5 h-[3px] w-14 rounded-full bg-accent shadow-[2px_2px_0_var(--color-ink)]"
      />
      {description && (
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          {description}
        </p>
      )}
    </Reveal>
  );
}
