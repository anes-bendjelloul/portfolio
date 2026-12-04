"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  /** Scroll velocity in pixels per second. */
  speed?: number;
};

export function Marquee({
  children,
  className,
  speed = 40,
}: MarqueeProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const measure = () => setContentWidth(content.getBoundingClientRect().width);
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  const duration =
    contentWidth > 0 ? contentWidth / Math.max(speed, 1) : 20;
  const style = {
    "--marquee-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <div className={`motion-marquee overflow-hidden ${className ?? ""}`}>
      <div className="sr-only">{children}</div>
      <motion.div
        aria-hidden="true"
        className="inline-flex w-max cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: -contentWidth, right: 0 }}
        dragMomentum={false}
      >
        <div
          className="motion-marquee-track flex w-max shrink-0"
          style={{ ...style, animation: reducedMotion ? "none" : undefined }}
        >
          <div ref={contentRef} className="flex w-max shrink-0">
            {children}
          </div>
          <div className="flex w-max shrink-0">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}
