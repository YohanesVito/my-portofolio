"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth reveal animations for sections (excluding navigation)
      gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
        // Skip if this is the navigation
        if (section.tagName === 'NAV') return;
        
        gsap.from(section, {
          opacity: 0,
          y: 50,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
          },
        });
      });

      // Parallax effect for decorative elements
      gsap.utils.toArray<HTMLElement>(".parallax").forEach((element) => {
        gsap.to(element, {
          y: -100,
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navigation />
      <main ref={mainRef} className="relative">
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
        <Footer />
      </main>
    </>
  );
}