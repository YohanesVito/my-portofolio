"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setAnimationComplete(true)
      });
      
      tl.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      })
      .from(subtitleRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.5")
      .fromTo(".hero-button", 
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "power3.out",
        }, 
        "-=0.4"
      );

      // Floating animation for decorative elements
      gsap.to(".float", {
        y: -20,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="section min-h-screen flex items-center justify-center relative overflow-hidden pt-20 vintage-paper"
    >
      {/* Decorative vintage elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border-2 border-vintage-tan/20 rounded-full float" />
      <div className="absolute bottom-32 right-20 w-24 h-24 border-2 border-vintage-gray/30 rotate-45 float" style={{ animationDelay: "1s" }} />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 text-vintage-cream text-shadow-vintage"
        >
          Vito Rizki
        </h1>
        <p
          ref={subtitleRef}
          className="text-xl md:text-3xl text-vintage-tan mb-4 font-serif italic"
        >
          Full-Stack Developer & Designer
        </p>
        <p className="text-lg text-vintage-cream/80 max-w-2xl mx-auto mb-14">
          Crafting beautiful, timeless web experiences with modern technology
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            className="hero-button px-8 py-3 bg-vintage-tan text-vintage-dark rounded-md font-serif font-semibold hover:bg-vintage-tan/90 transition-all"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            style={{ 
              opacity: animationComplete ? 1 : undefined,
              visibility: animationComplete ? 'visible' : undefined 
            }}
          >
            View My Work
          </button>
          <button
            className="hero-button px-8 py-3 border-2 border-vintage-tan text-vintage-cream rounded-md font-serif font-semibold hover:bg-vintage-tan/10 transition-all"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{ 
              opacity: animationComplete ? 1 : undefined,
              visibility: animationComplete ? 'visible' : undefined 
            }}
          >
            Get In Touch
          </button>
        </div>

        <button
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          className="my-4 x-6 absolute bottom-10 left-1/2 -translate-x-1/2 text-vintage-tan animate-bounce"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
}