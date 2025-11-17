"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ExternalLink } from "lucide-react";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      title: "SynauLearn",
      description: "Microlearning platform that turns complex blockchain education into a simple, gamified mobile experience",
      tech: ["Next.js", "Solidity", "Supabase", "PostgreSQL"],
      link: "https://farcaster.xyz/miniapps/rmyjRyYzTZ8a/synaulearn",
    },
    {
      title: "SaaS Dashboard",
      description: "Analytics dashboard with real-time data visualization and reporting",
      tech: ["React", "TypeScript", "D3.js", "Firebase"],
      link: "#",
    },
    {
      title: "Portfolio CMS",
      description: "Headless CMS for managing portfolio content with markdown support",
      tech: ["Next.js", "Contentful", "TailwindCSS"],
      link: "#",
    },
    {
      title: "Task Management App",
      description: "Collaborative task manager with real-time updates and team features",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section min-h-screen py-20 vintage-paper"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-12 text-center text-vintage-tan text-shadow-vintage">
          Featured Projects
        </h2>
        
        <div className="projects-grid grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="project-card card-hover bg-vintage-gray/30 border-2 border-vintage-gray rounded-lg overflow-hidden"
            >
              <div className="h-48 bg-vintage-tan/10 border-b-2 border-vintage-gray flex items-center justify-center overflow-hidden">
                <div className="text-6xl opacity-20 font-serif">{idx + 1}</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-vintage-cream mb-2">
                  {project.title}
                </h3>
                <p className="text-vintage-cream/70 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-vintage-dark border border-vintage-tan rounded-md text-xs text-vintage-cream"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-vintage-tan hover:text-vintage-tan/80 transition-colors">
                  View Project <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}