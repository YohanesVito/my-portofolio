"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Projects", "Services", "Contact"];

  const scrollToSection = (item: string) => {
    const element = document.getElementById(item.toLowerCase());
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full transition-all duration-300 ${
        scrolled
          ? "bg-vintage-dark/95 backdrop-blur-sm border-b border-vintage-gray"
          : "bg-transparent"
      }`}
      style={{ 
        zIndex: 9999,
        opacity: 1,
        visibility: 'visible',
        pointerEvents: 'auto'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={() => scrollToSection("home")}
            className="text-2xl font-serif font-bold text-vintage-tan text-shadow-vintage cursor-pointer hover:opacity-80 transition-opacity"
            style={{ opacity: 1 }}
          >
            Portfolio
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8" style={{ opacity: 1 }}>
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-vintage-cream hover:text-vintage-tan transition-colors font-serif cursor-pointer"
                style={{ 
                  opacity: 1,
                  display: 'inline-block',
                  visibility: 'visible'
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-vintage-cream cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            style={{ 
              opacity: 1,
              visibility: 'visible',
              zIndex: 10000
            }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div 
          className="md:hidden bg-vintage-dark/95 backdrop-blur-sm border-t border-vintage-gray"
          style={{ 
            opacity: 1,
            visibility: 'visible',
            zIndex: 9998
          }}
        >
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-4 py-3 text-vintage-cream hover:bg-vintage-gray rounded font-serif cursor-pointer"
                style={{ opacity: 1 }}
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