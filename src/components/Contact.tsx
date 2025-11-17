"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-content > *", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".contact-content",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section min-h-screen flex items-center py-20 vintage-paper"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <div className="contact-content">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-vintage-tan text-shadow-vintage">
            Let's Work Together
          </h2>
          <p className="text-xl text-vintage-cream/90 mb-12 font-serif italic">
            Have a project in mind? Let's create something timeless together.
          </p>
          
          <div className="flex gap-6 justify-center mb-12">
            <a
              href="mailto:vitorizki37@email.com"
              className="p-4 bg-vintage-gray border-2 border-vintage-tan rounded-full hover:bg-vintage-tan hover:text-vintage-dark transition-all"
            >
              <Mail size={24} />
            </a>
            <a
              href="https://github.com/YohanesVito"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-vintage-gray border-2 border-vintage-tan rounded-full hover:bg-vintage-tan hover:text-vintage-dark transition-all"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/yohanes-vito-rizki-darujati-218b3a1b9"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-vintage-gray border-2 border-vintage-tan rounded-full hover:bg-vintage-tan hover:text-vintage-dark transition-all"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://x.com/vitodarujati"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-vintage-gray border-2 border-vintage-tan rounded-full hover:bg-vintage-tan hover:text-vintage-dark transition-all"
            >
              <Twitter size={24} />
            </a>
          </div>
          
          <button className="px-8 py-3 bg-vintage-tan text-vintage-dark rounded-md font-serif font-semibold hover:bg-vintage-tan/90 transition-all inline-flex items-center gap-2">
            <Mail size={20} />
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}