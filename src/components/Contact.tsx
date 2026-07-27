"use client";

import { motion } from "motion/react";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import { RevealText } from "./RevealText";

const socials = [
  { icon: Mail, href: "mailto:vitorizki37@gmail.com", label: "Email" },
  { icon: Github, href: "https://github.com/YohanesVito", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/yohanes-vito-rizki-darujati-218b3a1b9",
    label: "LinkedIn",
  },
  { icon: Twitter, href: "https://x.com/vitodarujati", label: "X" },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="section flex min-h-screen items-center py-24 vintage-paper"
    >
      <div className="mx-auto w-full max-w-3xl px-6 text-center">
        <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan">
          05 / Contact
        </div>
        <h2 className="mb-6 text-4xl font-bold text-vintage-cream text-shadow-vintage md:text-7xl">
          <RevealText text="Let's Work Together" className="justify-center" />
        </h2>

        <motion.p
          className="mx-auto mb-12 max-w-xl font-serif text-xl italic text-vintage-cream/90"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Got a product, a contract, or a prototype to build? Let&apos;s talk.
        </motion.p>

        <motion.div
          className="mb-12 flex justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={social.label}
              whileHover={{ y: -6, scale: 1.05 }}
              className="rounded-full border-2 border-vintage-tan bg-vintage-gray p-4 text-vintage-cream transition-colors hover:bg-vintage-tan hover:text-vintage-dark"
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href="mailto:vitorizki37@gmail.com"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="inline-flex items-center gap-2 rounded-md bg-vintage-tan px-8 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-vintage-dark transition-colors hover:bg-vintage-tan/90"
        >
          <Mail size={18} /> Contact Me
        </motion.a>
      </div>
    </section>
  );
}
