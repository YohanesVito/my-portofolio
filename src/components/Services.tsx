"use client";

import { motion } from "motion/react";
import { Code2, Smartphone, Blocks, Cpu } from "lucide-react";
import { RevealText } from "./RevealText";

const services = [
  {
    icon: Code2,
    title: "Web & Product",
    description:
      "Full-stack products on Next.js and TypeScript, with REST APIs and headless integrations.",
  },
  {
    icon: Smartphone,
    title: "Mobile",
    description:
      "Native iOS in SwiftUI and cross-platform Flutter apps, shipped to TestFlight and real users.",
  },
  {
    icon: Blocks,
    title: "Web3 & Contracts",
    description:
      "Solidity contracts and dApps shipped across Base, Lisk, Mantle, 0G, and Stellar.",
  },
  {
    icon: Cpu,
    title: "Systems & IoT",
    description:
      "Odoo ERP implementations, REST connectors, and hardware prototypes on ESP32 and Arduino.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export function Services() {
  return (
    <section id="services" className="section min-h-screen py-24 bg-vintage-gray/20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan">
            04 / Services
          </div>
          <h2 className="text-4xl font-bold text-vintage-cream text-shadow-vintage md:text-6xl">
            <RevealText text="What I Do" />
          </h2>
        </div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={item}
              whileHover={{ y: -8 }}
              className="rounded-lg border-2 border-vintage-gray bg-vintage-gray/30 p-6 text-center transition-shadow hover:shadow-[0_20px_40px_rgba(148,137,121,0.3)]"
            >
              <service.icon
                size={40}
                strokeWidth={1.5}
                className="mx-auto mb-4 text-vintage-tan"
              />
              <h3 className="mb-2 font-serif text-xl font-bold text-vintage-cream">
                {service.title}
              </h3>
              <p className="text-vintage-cream/70">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
