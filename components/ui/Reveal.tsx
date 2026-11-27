"use client";

import { motion } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  // Animate on mount instead of when scrolled into view (for above-the-fold content).
  immediate?: boolean;
};

const hidden = { opacity: 0, y: 20 };
const shown = { opacity: 1, y: 0 };

export function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: RevealProps) {
  const transition = { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={hidden}
        animate={shown}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -64px 0px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
