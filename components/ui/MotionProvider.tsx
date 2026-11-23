"use client";

import { MotionConfig } from "motion/react";

// Respects the user's reduced-motion preference across every animation.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
