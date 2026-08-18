"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Quote, Sparkles } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";

export const FacultySection: React.FC = () => {
  return (
    <section className="relative w-full py-28 sm:py-36 bg-[#080A0E] text-[#F2EFE9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#D4AF37]/30 text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4AF37]">
            <GraduationCap size={12} />
            Academic Leadership & Mentors
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F2EFE9] leading-tight">
            Mentors of Excellence
          </h2>
          <p className="text-base sm:text-lg font-sans text-[#9BA5B4] font-light leading-relaxed">
            Distinguished educators, researchers, and polyglot scholars dedicated to unlocking the highest potential of every student through rigorous mentorship.
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACADEMY_DATA.facultyList.map((faculty, idx) => (
            <motion.div
              key={faculty.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-6 sm:p-8 rounded-3xl bg-[#11141D] border border-white/[0.08] hover:border-[#10B981]/40 transition-all flex flex-col justify-between space-y-6 shadow-xl group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-white/[0.1] flex items-center justify-center font-serif text-xl font-bold text-[#10B981] group-hover:scale-105 transition-transform">
                    {faculty.name.split(" ")[1]?.[0] || faculty.name[0]}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A99AD] bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.06]">
                    {faculty.department}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#F2EFE9] font-medium group-hover:text-[#10B981] transition-colors">
                    {faculty.name}
                  </h3>
                  <p className="text-xs font-mono text-[#D4AF37] mt-0.5">
                    {faculty.role}
                  </p>
                  <p className="text-[11px] font-sans text-[#8A99AD] mt-1">
                    {faculty.qualification}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.05] relative">
                  <Quote size={14} className="text-white/20 mb-1" />
                  <p className="text-xs font-serif italic text-[#E2DFD2] leading-relaxed">
                    &ldquo;{faculty.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#8A99AD]">
                <span>SFAE Core Faculty</span>
                <span className="text-[#10B981] font-semibold">15:1 Ratio</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
