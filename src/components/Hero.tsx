"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useLenis } from "lenis/react";
import { RevealText } from "./RevealText";
import { MagneticButton } from "./MagneticButton";
import { HeroBackground } from "./HeroBackground";

export function Hero({ ready }: { ready: boolean }) {
  const lenis = useLenis();
  const go = (id: string) => lenis?.scrollTo(`#${id}`);

  return (
    <section
      id="home"
      className="section relative flex min-h-screen items-center justify-center overflow-hidden pt-20 vintage-paper"
    >
      <HeroBackground />

      <motion.div
        className="absolute left-10 top-24 h-32 w-32 rounded-full border border-vintage-tan/20"
        animate={{ y: [-12, 12] }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 right-16 h-24 w-24 border border-vintage-gray/40"
        style={{ rotate: 45 }}
        animate={{ y: [12, -12] }}
        transition={{ duration: 3.6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Portfolio · Est. 2025
        </motion.p>

        <h1 className="mb-6 text-6xl font-bold leading-[0.95] text-vintage-cream text-shadow-vintage md:text-8xl lg:text-9xl">
          <RevealText text="Yohanes Vito" play={ready} delay={0.3} className="justify-center" />
        </h1>

        <p className="mb-4 font-serif text-xl italic text-vintage-tan md:text-3xl">
          <RevealText
            text="Software Engineer · Web3 & Mobile"
            play={ready}
            delay={0.65}
            stagger={0.05}
            className="justify-center"
          />
        </p>

        <motion.p
          className="mx-auto mb-14 max-w-2xl text-lg text-vintage-cream/80"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          Building across web, mobile, and on-chain, from hackathon prototypes
          to systems running in production.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <MagneticButton
            onClick={() => go("projects")}
            className="rounded-md bg-vintage-tan px-8 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-vintage-dark transition-colors hover:bg-vintage-tan/90"
          >
            View My Work
          </MagneticButton>
          <MagneticButton
            onClick={() => go("contact")}
            className="rounded-md border-2 border-vintage-tan px-8 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-vintage-cream transition-colors hover:bg-vintage-tan/10"
          >
            Get In Touch
          </MagneticButton>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.button
          onClick={() => go("about")}
          aria-label="Scroll to about"
          className="text-vintage-tan"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={32} />
        </motion.button>
      </div>
    </section>
  );
}
