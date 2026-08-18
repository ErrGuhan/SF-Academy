"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Phone, Mail, ArrowUpRight, ShieldCheck, Heart } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";
import { PolicyModal } from "../ui/PolicyModal";

export const Footer: React.FC = () => {
  const [policyType, setPolicyType] = useState<"privacy" | "terms" | null>(null);

  return (
    <>
      <footer className="relative w-full bg-[#06080D] text-[#F2EFE9] border-t border-white/[0.08] pt-20 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
          {/* Top Brand Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06] items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#11141E] border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <span className="font-serif text-xl font-bold tracking-wider text-[#F2EFE9] block">
                    {ACADEMY_DATA.institution.name}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-[#10B981] uppercase font-semibold">
                    {ACADEMY_DATA.institution.tagline} · Pondicherry
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-sans text-[#9BA5B4] font-light max-w-lg leading-relaxed">
                An innovative learning academy dedicated to developing confident, capable, and future-ready individuals.
              </p>

              <div className="space-y-2 pt-2 text-xs font-mono text-[#8A99AD]">
                <div className="flex items-center gap-2 text-[#E2DFD2]">
                  <MapPin size={14} className="text-[#10B981] shrink-0" />
                  <span>{ACADEMY_DATA.institution.location}</span>
                </div>
                <div className="flex items-center gap-2 text-[#E2DFD2]">
                  <Phone size={14} className="text-[#06B6D4] shrink-0" />
                  <span>{ACADEMY_DATA.institution.phone} | {ACADEMY_DATA.institution.secondaryPhone}</span>
                </div>
                <div className="flex items-center gap-2 text-[#E2DFD2]">
                  <Mail size={14} className="text-[#D4AF37] shrink-0" />
                  <span>{ACADEMY_DATA.institution.email}</span>
                </div>
              </div>
            </div>

            {/* Quick Links Matrix */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-mono">
              <div className="space-y-3">
                <h5 className="text-[#F2EFE9] uppercase tracking-widest font-semibold">Navigation</h5>
                <ul className="space-y-2 text-[#8A99AD]">
                  <li><a href="#vision" className="hover:text-[#10B981] transition-colors">About Us</a></li>
                  <li><a href="#programs" className="hover:text-[#10B981] transition-colors">Our Programs</a></li>
                  <li><a href="#skills" className="hover:text-[#10B981] transition-colors">Courses & Skills</a></li>
                  <li><a href="#admissions" className="hover:text-[#10B981] transition-colors">Admissions 2026–27</a></li>
                </ul>
              </div>

              <div className="space-y-3">
                <h5 className="text-[#F2EFE9] uppercase tracking-widest font-semibold">Quick Links</h5>
                <ul className="space-y-2 text-[#8A99AD]">
                  <li><a href="#blog" className="hover:text-[#10B981] transition-colors">Blog & News</a></li>
                  <li><a href="#events" className="hover:text-[#10B981] transition-colors">Events Calendar</a></li>
                  <li><a href="#gallery" className="hover:text-[#10B981] transition-colors">Photo Gallery</a></li>
                  <li><a href="#careers" className="hover:text-[#10B981] transition-colors">Careers</a></li>
                </ul>
              </div>

              <div className="space-y-3">
                <h5 className="text-[#F2EFE9] uppercase tracking-widest font-semibold">Legal & Policy</h5>
                <ul className="space-y-2 text-[#8A99AD]">
                  <li>
                    <button
                      onClick={() => setPolicyType("privacy")}
                      className="hover:text-[#10B981] transition-colors text-left"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setPolicyType("terms")}
                      className="hover:text-[#10B981] transition-colors text-left"
                    >
                      Terms of Service
                    </button>
                  </li>
                  <li><a href="#contact" className="hover:text-[#10B981] transition-colors">Contact Campus</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Copyright Row */}
          <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8A99AD]">
            <div>
              © 2026 SF Academy of Excellence. Pondicherry, India.
            </div>
            <div className="flex items-center gap-2 text-[#10B981]">
              <ShieldCheck size={14} />
              <span>SSLC & CBSE Integrated Curriculum</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy Lightbox Modal */}
      <PolicyModal
        type={policyType}
        onClose={() => setPolicyType(null)}
      />
    </>
  );
};
