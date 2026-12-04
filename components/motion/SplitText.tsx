"use client";

import type { Variants } from "motion/react";
import { motion } from "motion/react";

type SplitTextProps = {
  text: string;
  className?: string;
  mode?: "word" | "char";
  delay?: number;
  stagger?: number;
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function SplitText({
  text,
  className,
  mode = "word",
  delay = 0,
  stagger = 0.045,
}: SplitTextProps) {
  const pieces =
    mode === "word" ? text.split(/(\s+)/) : Array.from(text);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: delay,
              staggerChildren: stagger,
            },
          },
        }}
      >
        {pieces.map((piece, index) =>
          /^\s+$/.test(piece) ? (
            <span key={`${index}-${piece}`}>{piece}</span>
          ) : (
            <motion.span
              key={`${index}-${piece}`}
              className="inline-block"
              variants={itemVariants}
            >
              {piece}
            </motion.span>
          ),
        )}
      </motion.span>
    </span>
  );
}
