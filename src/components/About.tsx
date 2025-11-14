"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-tag", {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".skills-container",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "TailwindCSS",
    "GSAP",
    "PostgreSQL",
    "MongoDB",
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section min-h-screen flex items-center py-20 bg-vintage-gray/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-12 text-center text-vintage-tan text-shadow-vintage">
          About Me
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-vintage-cream/90 leading-relaxed">
              I'm a passionate developer with 5+ years of experience building elegant
              web applications. I specialize in creating seamless user experiences with
              clean, efficient code.
            </p>
            <p className="text-lg text-vintage-cream/90 leading-relaxed">
              My approach combines timeless design principles with cutting-edge
              technology, ensuring that every project stands the test of time.
            </p>
            
            <div className="skills-container">
              <h3 className="text-xl font-serif font-semibold mb-4 text-vintage-tan">
                Technologies & Tools
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag px-4 py-2 bg-vintage-dark border-2 border-vintage-tan rounded-md text-sm font-serif"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="parallax w-full h-96 bg-vintage-tan/10 border-4 border-vintage-tan rounded-lg relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border-2 border-vintage-cream/30 rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}