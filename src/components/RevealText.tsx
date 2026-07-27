"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  /** Controlled trigger. If omitted, the text reveals when scrolled into view. */
  play?: boolean;
  delay?: number;
  stagger?: number;
  className?: string;
};

export function RevealText({
  text,
  play,
  delay = 0,
  stagger = 0.08,
  className = "",
}: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const controlled = play !== undefined;

  return (
    <span className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] mr-[0.28em]">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "115%" }}
            {...(reduce
              ? {}
              : controlled
                ? { animate: play ? { y: "0%" } : { y: "115%" } }
                : {
                    whileInView: { y: "0%" },
                    viewport: { once: true, margin: "-12%" },
                  })}
            transition={{
              duration: 0.8,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
