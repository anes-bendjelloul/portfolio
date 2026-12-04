"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

export type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  once?: boolean;
};

const hidden = { opacity: 0, y: 20 };
const shown = { opacity: 1, y: 0 };

export function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
  once = true,
}: RevealProps) {
  const transition = {
    duration: 0.65,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  };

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
      viewport={{ once, amount: 0.15, margin: "0px 0px -64px 0px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
