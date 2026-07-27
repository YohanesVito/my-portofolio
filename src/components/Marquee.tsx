"use client";

import { motion } from "motion/react";

type Props = {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export function Marquee({ items, duration = 26, reverse = false, className = "" }: Props) {
  const row = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden border-y border-vintage-gray bg-vintage-dark py-6 ${className}`}
    >
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="mx-8 flex items-center gap-8 font-serif text-3xl italic text-vintage-tan md:text-5xl"
          >
            {item}
            <span className="not-italic text-vintage-gray">&#10022;</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
