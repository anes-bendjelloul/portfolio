import Image from "next/image";
import type { ProjectScreenshot } from "@/data/project";

type ScreenshotFrameProps = {
  screenshot: ProjectScreenshot;
  priority?: boolean;
  className?: string;
};

// Browser-style frame that keeps the screenshot's natural aspect ratio.
export function ScreenshotFrame({
  screenshot,
  priority = false,
  className = "",
}: ScreenshotFrameProps) {
  return (
    <figure className={className}>
      <div className="sketch-frame overflow-hidden">
        <div className="flex items-center gap-2 border-b border-ink/15 bg-canvas px-4 py-3">
          <span aria-hidden className="size-2.5 rounded-full bg-accent/30" />
          <span aria-hidden className="size-2.5 rounded-full bg-accent/20" />
          <span aria-hidden className="size-2.5 rounded-full bg-ink/20" />
        </div>
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          priority={priority}
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{screenshot.caption}</figcaption>
    </figure>
  );
}
