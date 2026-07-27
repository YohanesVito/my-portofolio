"use client";

import { useLenis } from "lenis/react";
import { Marquee } from "./Marquee";
import { VisitorCounter } from "./VisitorCounter";

export function Footer() {
  const lenis = useLenis();
  const links = ["About", "Projects", "Services", "Contact"];

  return (
    <footer className="border-t border-vintage-gray bg-vintage-dark">
      <Marquee
        items={["Available for work", "Let's build something", "Say hello"]}
        duration={30}
      />

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 font-serif text-xl font-bold text-vintage-tan">
              Yohanes Vito
            </h3>
            <p className="text-vintage-cream/70">
              Software engineer building across web, mobile, and on-chain.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-xl font-bold text-vintage-tan">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {links.map((item) => (
                <li key={item}>
                  <button
                    onClick={() => lenis?.scrollTo(`#${item.toLowerCase()}`)}
                    className="text-vintage-cream/70 transition-colors hover:text-vintage-tan"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-xl font-bold text-vintage-tan">
              Get In Touch
            </h3>
            <p className="mb-2 text-vintage-cream/70">vitorizki37@gmail.com</p>
            <p className="text-vintage-cream/70">Available for freelance work</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 border-t border-vintage-gray pt-8 font-mono text-xs uppercase tracking-widest text-vintage-cream/60 sm:flex-row sm:justify-between">
          <span>© 2025 Yohanes Vito. All rights reserved.</span>
          <VisitorCounter />
        </div>
      </div>
    </footer>
  );
}
