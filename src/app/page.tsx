"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Preloader } from "@/components/Preloader";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const ticker = [
    "Web3",
    "Mobile",
    "Full-Stack",
    "Smart Contracts",
    "IoT",
    "ERP",
  ];

  return (
    <>
      <AnimatePresence>
        {!loaded && (
          <Preloader key="preloader" onComplete={() => setLoaded(true)} />
        )}
      </AnimatePresence>

      <Navigation />
      <main className="relative">
        <Hero ready={loaded} />
        <Marquee items={ticker} />
        <About />
        <Projects />
        <Experience />
        <Services />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
