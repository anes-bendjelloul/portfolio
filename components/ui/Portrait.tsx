import Image from "next/image";
import { profile } from "@/data/profile";

type PortraitProps = {
  variant?: "arch" | "tall";
  className?: string;
};

// Renders the photo from `profile.portrait`, or an elegant placeholder when it is null.
export function Portrait({ variant = "arch", className = "" }: PortraitProps) {
  const shape =
    variant === "arch"
      ? "rounded-t-[999px] rounded-b-3xl aspect-[4/5]"
      : "rounded-3xl aspect-[3/4]";
  // The subject sits right of centre in the photo, so bias the crop towards him.
  const position = variant === "arch" ? "62% 38%" : "60% 50%";

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b from-accent-soft to-surface ${shape} ${className}`}
    >
      {profile.portrait ? (
        <Image
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      ) : (
        <div
          role="img"
          aria-label="Portrait placeholder"
          className="absolute inset-0 flex flex-col items-center justify-end"
        >
          <svg
            viewBox="0 0 200 220"
            className="w-4/5 text-accent/20"
            fill="currentColor"
            aria-hidden
          >
            <circle cx="100" cy="82" r="46" />
            <path d="M8 220c0-52 40-84 92-84s92 32 92 84Z" />
          </svg>
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/60">
            Portrait placeholder
          </span>
        </div>
      )}
    </div>
  );
}
