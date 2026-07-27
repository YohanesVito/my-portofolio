"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Layered hero backdrop:
 * - blurred orbs (always present, pure CSS)
 * - drifting outline "masthead" word (editorial magazine feel)
 * - optional ambient video: drop /public/hero.webm or /public/hero.mp4
 *   (optional poster /public/hero-poster.jpg). Absent -> transparent, no broken state.
 */
export function HeroBackground() {
  const reduce = useReducedMotion();
  const word = "Portfolio";
  const strip = [word, word, word, word];

  return (
    <div aria-hidden className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute -left-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-vintage-tan/10 blur-[120px]" />
      <div className="absolute -bottom-24 right-0 h-[26rem] w-[26rem] rounded-full bg-vintage-gray/40 blur-[120px]" />

      {/* Masthead: giant faint outline word drifting slowly */}
      <div className="absolute inset-0 flex items-center overflow-hidden">
        <motion.div
          className="flex w-max whitespace-nowrap"
          animate={{ x: reduce ? "0%" : ["0%", "-50%"] }}
          transition={{ duration: 55, ease: "linear", repeat: Infinity }}
        >
          {strip.map((w, i) => (
            <span
              key={i}
              className="mx-6 font-serif font-bold uppercase leading-none tracking-tight"
              style={{
                fontSize: "22vw",
                color: "transparent",
                WebkitTextStroke: "2px rgba(148, 137, 121, 0.16)",
              }}
            >
              {w}
            </span>
          ))}
        </motion.div>
      </div>

      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-overlay"
      >
        <source src="/hero.webm" type="video/webm" />
        <source src="/hero.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
