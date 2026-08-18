"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, GraduationCap } from "lucide-react";

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenApply: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenApply }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Our Programs", href: "#programs" },
    { label: "Our Offerings", href: "#offerings" },
    { label: "Admissions", href: "#admissions" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
            : "py-4 bg-[#FAF9F5]/90 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3.5 group focus:outline-none">
            <div className="w-11 h-11 rounded-2xl bg-white border border-[#B48222]/30 shadow-sm flex items-center justify-center text-[#B48222] transition-transform group-hover:scale-105">
              <GraduationCap size={24} className="text-[#B48222]" />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#083344] block leading-none">
                SF Academy
              </span>
              <span className="text-[10px] font-sans tracking-[0.25em] text-[#B48222] uppercase font-bold block mt-1">
                OF EXCELLENCE
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#B48222] transition-colors py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#B48222] transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-full hover:bg-gray-100/80 text-[#475569] hover:text-[#083344] transition-colors focus:outline-none"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {/* Apply Now Gold Pill Button */}
            <button
              onClick={onOpenApply}
              className="px-6 py-2.5 rounded-full bg-[#8A6714] hover:bg-[#72540F] text-white text-sm font-semibold tracking-wide transition-all shadow-sm hover:shadow active:scale-98"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-xl text-[#475569]"
            >
              <Search size={20} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#083344]"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-0 top-[68px] z-30 bg-white border-b border-gray-200 p-6 space-y-4 shadow-lg md:hidden"
          >
            <div className="grid grid-cols-2 gap-3 text-sm font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-gray-50 text-[#083344] hover:bg-[#B48222]/10 hover:text-[#B48222]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApply();
              }}
              className="w-full py-3 rounded-xl bg-[#8A6714] text-white font-semibold text-sm"
            >
              Apply Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
