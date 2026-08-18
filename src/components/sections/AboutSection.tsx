"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Target, BookOpen, Sparkles, CheckCircle2 } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
            <Sparkles size={12} />
            New Era Of Excellence in Pondicherry
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
            A New Vision for Learning in Pondicherry
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            SF Academy of Excellence is emerging as a premier center for quality education and meaningful growth. Our supportive environment encourages knowledge, discipline, and lifelong success for every student.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-[#B48222]">
                <Compass size={22} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#083344]">
                Our Vision
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {ACADEMY_DATA.institution.vision}
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-[#083344]">
                <Target size={22} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#083344]">
                Our Mission
              </h3>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-[#475569]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
                <span>Offer student-focused learning with high academic standards.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
                <span>Integrate real-world skills with classroom education.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
                <span>Empower students through guidance, mentoring, and confidence building.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
                <span>Foster a supportive environment that encourages growth and innovation.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
