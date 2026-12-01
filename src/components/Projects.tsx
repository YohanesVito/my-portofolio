"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { RevealText } from "./RevealText";
import { AssetImage } from "./AssetImage";
import { Tilt } from "./Tilt";
import { projectPlaceholder } from "@/lib/placeholders";
import { projects, FILTERS, type Filter } from "@/data/projects";

function linkLabel(url: string): string {
  if (url.includes("github.com")) return "Code";
  if (url.includes("docs.google") || url.includes("drive.google")) return "Read";
  if (url.includes("testflight.apple.com")) return "TestFlight";
  if (url.includes("apps.apple.com")) return "App Store";
  if (url.includes("instagram.com")) return "Instagram";
  return "Live";
}

const cardClass = (highlight: boolean) =>
  `group block h-full overflow-hidden rounded-lg border-2 bg-vintage-gray/30 ${
    highlight ? "border-vintage-tan" : "border-vintage-gray"
  }`;

export function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const numbered = projects.map((p, i) => ({ ...p, no: i + 1 }));
  const filtered =
    active === "All" ? numbered : numbered.filter((p) => p.category === active);

  return (
    <section id="projects" className="section min-h-screen py-24 vintage-paper">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan">
            02 / Work
          </div>
          <h2 className="text-4xl font-bold text-vintage-cream text-shadow-vintage md:text-6xl">
            <RevealText text="Featured Projects" />
          </h2>
        </div>

        {/* Category filter */}
        <div className="mb-12 flex flex-wrap gap-3">
          {FILTERS.map((f) => {
            const count =
              f === "All"
                ? projects.length
                : projects.filter((p) => p.category === f).length;
            const isActive = active === f;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                aria-pressed={isActive}
                className={`rounded-md border-2 px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                  isActive
                    ? "border-vintage-tan bg-vintage-tan text-vintage-dark"
                    : "border-vintage-gray text-vintage-cream/70 hover:border-vintage-tan hover:text-vintage-tan"
                }`}
              >
                {f}
                <span className="ml-2 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const subs = project.submissions ?? [];
              const award = subs.find((s) => s.award)?.award;
              const card = (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-vintage-gray bg-vintage-gray/40">
                    <AssetImage
                      src={project.image}
                      fallback={projectPlaceholder(project.no, project.title)}
                      alt={project.title}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover grayscale transition-[filter] duration-700 ease-out group-hover:grayscale-0"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-vintage-tan mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vintage-dark/50 to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded bg-vintage-dark/70 px-2 py-0.5 font-mono text-xs uppercase tracking-widest text-vintage-cream/90">
                        {String(project.no).padStart(2, "0")}
                      </span>
                      {project.role && (
                        <span className="rounded border border-vintage-cream/30 bg-vintage-dark/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-vintage-cream/70">
                          {project.role}
                        </span>
                      )}
                    </div>
                    <div className="absolute right-4 top-4 flex items-center gap-2">
                      {award && (
                        <span className="flex items-center gap-1 rounded bg-vintage-tan px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-vintage-dark">
                          <Trophy size={11} strokeWidth={2.5} />
                          {award}
                        </span>
                      )}
                      <span className="rounded border border-vintage-tan/60 bg-vintage-dark/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-vintage-tan">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 font-serif text-2xl font-bold text-vintage-cream">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-vintage-cream/70">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-vintage-tan bg-vintage-dark px-3 py-1 font-mono text-xs text-vintage-cream"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(project.link || project.repo || project.instagram) && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {[project.link, project.repo, project.instagram]
                          .filter(Boolean)
                          .map((url) => (
                            <a
                              key={url}
                              href={url as string}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md border border-vintage-tan px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-vintage-tan transition-colors hover:bg-vintage-tan hover:text-vintage-dark"
                            >
                              {linkLabel(url as string)}
                              <ArrowUpRight size={13} />
                            </a>
                          ))}
                      </div>
                    )}

                    {subs.length > 0 && (
                      <div className="mt-5 border-t border-vintage-gray pt-4">
                        <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-vintage-cream/50">
                          {subs.length > 1
                            ? `Submitted to · ${subs.length}`
                            : "Submitted to"}
                        </div>
                        <ul className="space-y-2">
                          {subs.map((s) => (
                            <li
                              key={s.event}
                              className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest"
                            >
                              {s.url ? (
                                <a
                                  href={s.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-vintage-tan underline-offset-4 hover:underline"
                                >
                                  {s.event}
                                  <ArrowUpRight size={12} />
                                </a>
                              ) : (
                                <span className="text-vintage-cream/70">
                                  {s.event}
                                </span>
                              )}
                              {s.award && (
                                <span className="rounded bg-vintage-tan px-1.5 py-0.5 text-[9px] font-semibold text-vintage-dark">
                                  {s.award}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </>
              );

              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx, 5) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Tilt lift className={cardClass(!!award)}>
                    {card}
                  </Tilt>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
