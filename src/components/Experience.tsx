"use client";

import { motion } from "motion/react";
import { RevealText } from "./RevealText";
import { experience, education } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section py-24 bg-vintage-gray/20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan">
            03 / Experience
          </div>
          <h2 className="text-4xl font-bold text-vintage-cream text-shadow-vintage md:text-6xl">
            <RevealText text="Where I've Been" />
          </h2>
        </div>

        <div className="border-t border-vintage-gray">
          {experience.map((item, idx) => (
            <motion.div
              key={item.period + item.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid gap-4 border-b border-vintage-gray py-10 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <div className="font-serif text-2xl font-bold text-vintage-tan md:text-3xl">
                  {item.period}
                </div>
              </div>

              <div className="md:col-span-9">
                <h3 className="font-serif text-2xl font-bold text-vintage-cream">
                  {item.role}
                </h3>
                {item.org && (
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-vintage-tan/80">
                    {item.org}
                  </div>
                )}
                {item.description && (
                  <p className="mt-4 max-w-3xl leading-relaxed text-vintage-cream/70">
                    {item.description}
                  </p>
                )}
                {item.tags && item.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-vintage-tan/60 px-3 py-1 font-mono text-xs text-vintage-cream/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16"
        >
          <div className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan">
            Education
          </div>
          <div className="border-t border-vintage-gray">
            {education.map((item) => (
              <div
                key={item.school}
                className="grid gap-2 border-b border-vintage-gray py-6 md:grid-cols-12 md:gap-8"
              >
                <div className="font-serif text-xl font-bold text-vintage-tan md:col-span-3">
                  {item.period}
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-serif text-xl font-bold text-vintage-cream">
                    {item.school}
                  </h3>
                  <p className="mt-1 text-vintage-cream/70">{item.degree}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
