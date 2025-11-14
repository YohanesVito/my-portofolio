"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful, user-friendly interfaces that engage and delight users",
    },
    {
      icon: "💻",
      title: "Web Development",
      description: "Custom websites and applications built with modern technologies",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description: "Seamless experiences across all devices and screen sizes",
    },
    {
      icon: "⚡",
      title: "Performance",
      description: "Lightning-fast websites optimized for speed and SEO",
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section min-h-screen py-20 bg-vintage-gray/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-12 text-center text-vintage-tan text-shadow-vintage">
          Services
        </h2>
        
        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="service-card card-hover bg-vintage-gray/30 border-2 border-vintage-gray rounded-lg p-6 text-center"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-serif font-bold text-vintage-cream mb-2">
                {service.title}
              </h3>
              <p className="text-vintage-cream/70">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}