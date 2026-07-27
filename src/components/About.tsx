"use client";

import { motion } from "motion/react";
import { RevealText } from "./RevealText";
import { AssetImage } from "./AssetImage";
import { portraitPlaceholder } from "@/lib/placeholders";
import { Tilt } from "./Tilt";

const skills = [
  "TypeScript",
  "Next.js",
  "React",
  "Solidity",
  "SwiftUI",
  "Flutter",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Odoo",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export function About() {
  return (
    <section
      id="about"
      className="section relative flex min-h-screen items-center bg-vintage-gray/20 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan">
            01 / About
          </div>
          <h2 className="text-4xl font-bold text-vintage-cream text-shadow-vintage md:text-6xl">
            <RevealText text="About Me" />
          </h2>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-lg leading-relaxed text-vintage-cream/90">
              A curious, systems-oriented builder who enjoys turning ideas into
              practical solutions. I think the best way to understand something
              is to build it, then test it in a real situation.
            </p>
            <p className="text-lg leading-relaxed text-vintage-cream/90">
              Three years as a software engineer at Rheem Indonesia, plus R&amp;D
              work and six semesters as a teaching assistant at Duta Wacana.
              Currently at Apple Developer Academy, building for Apple platforms.
            </p>
            <p className="text-lg leading-relaxed text-vintage-cream/90">
              On the side I take freelance work (ERP, mobile, and IoT for real
              clients) and ship at hackathons across Base, Lisk, Mantle, 0G, and
              Stellar. Placed 1st in the Mantle Research Challenge of 430+
              entries, and a Base Batches 002 Builder Track finalist (top 50 of
              900+) with SynauLearn.
            </p>

            <div>
              <h3 className="mb-4 font-serif text-xl font-semibold text-vintage-tan">
                Technologies &amp; Tools
              </h3>
              <motion.div
                className="flex flex-wrap gap-3"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={item}
                    className="rounded-md border-2 border-vintage-tan bg-vintage-dark px-4 py-2 font-mono text-sm text-vintage-cream"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pointer-events-none absolute -right-4 -top-4 h-full w-full rounded-lg border border-vintage-tan/30" />
            <Tilt
              max={7}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg border-4 border-vintage-tan bg-vintage-gray/40"
            >
              <AssetImage
                src="/profile.JPG"
                fallback={portraitPlaceholder()}
                alt="Portrait of Yohanes Vito"
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover grayscale transition-[filter] duration-700 ease-out group-hover:grayscale-0"
              />
              {/* Duotone tint - recolors the photo to the vintage palette; fades out on hover to reveal true color */}
              <div className="pointer-events-none absolute inset-0 bg-vintage-tan mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />
              {/* Depth gradient (kept subtle in both states) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vintage-dark/50 via-transparent to-transparent" />
            </Tilt>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
