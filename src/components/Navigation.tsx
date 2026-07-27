"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    "Home",
    "About",
    "Projects",
    "Experience",
    "Services",
    "Contact",
  ];

  const go = (item: string) => {
    lenis?.scrollTo(`#${item.toLowerCase()}`);
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-vintage-dark/95 backdrop-blur-sm border-b border-vintage-gray"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={() => go("home")}
            className="text-2xl font-serif font-bold text-vintage-tan text-shadow-vintage cursor-pointer hover:opacity-80 transition-opacity"
          >
            Portfolio
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => go(item)}
                className="text-vintage-cream hover:text-vintage-tan transition-colors font-mono text-xs uppercase tracking-widest cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-vintage-cream cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-vintage-dark/95 backdrop-blur-sm border-t border-vintage-gray">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => go(item)}
                className="block w-full text-left px-4 py-3 text-vintage-cream hover:bg-vintage-gray rounded font-mono text-xs uppercase tracking-widest cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
