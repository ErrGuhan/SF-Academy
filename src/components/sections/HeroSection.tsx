"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Compass, GraduationCap, MapPin, CheckCircle2, Star } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";

interface HeroSectionProps {
  onExploreClick: () => void;
  onApplyClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick, onApplyClick }) => {
  return (
    <section className="relative min-h-[90vh] w-full flex flex-col justify-between pt-28 sm:pt-36 pb-16 bg-[#FAF9F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
        {/* Left Text Column */}
        <div className="w-full lg:w-7/12 space-y-6 sm:space-y-8 text-left">
          {/* Institutional Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span className="text-[11px] font-sans tracking-[0.2em] text-[#B48222] uppercase font-bold">
              Pondicherry · SSLC & CBSE Integrated Excellence
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="font-serif font-bold tracking-tight text-[#083344] text-4xl sm:text-5xl lg:text-6xl leading-[1.12]">
              SF Academy of Excellence <br />
              <span className="font-normal italic text-[#B48222]">
                Shaping Future Leaders
              </span>
            </h1>
          </div>

          {/* Subheading */}
          <p className="max-w-2xl text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            Empowering young learners with a balance of strong discipline, progressive teaching methods, and well-rounded character development in Pondicherry.
          </p>

          {/* Value Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs font-medium text-[#083344]">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
              <span>Foundation & Board Prep (Grades 3–10)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
              <span>Specialized Streams: Science, Tech & Commerce</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
              <span>Multilingual Lab: English, French, Hindi & Tamil</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
              <span>AI, Coding & Practical Skill Mastery</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={onApplyClick}
              className="px-8 py-3.5 rounded-full bg-[#8A6714] hover:bg-[#72540F] text-white text-sm font-semibold tracking-wide transition-all shadow-sm hover:shadow flex items-center gap-2"
            >
              <span>Enroll Now (2026–27)</span>
              <ArrowRight size={15} />
            </button>

            <button
              onClick={onExploreClick}
              className="px-8 py-3.5 rounded-full bg-white hover:bg-gray-100 text-[#083344] text-sm font-semibold tracking-wide border border-gray-200 transition-all shadow-sm"
            >
              Explore Programs
            </button>
          </div>
        </div>

        {/* Right Photography Card */}
        <div className="w-full lg:w-5/12">
          <div className="relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-[0_12px_40px_rgb(0,0,0,0.06)] p-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
              <img
                src={ACADEMY_DATA.institution.heroImage}
                alt="SF Academy of Excellence Campus"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#083344]">Main Campus & Labs</span>
                <span className="text-xs font-semibold text-[#B48222]">Muthialpet, Pondicherry</span>
              </div>
              <p className="text-xs text-[#64748B]">
                Interactive classrooms, dedicated science labs, and multilingual language consoles.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-[0_4px_25px_rgb(0,0,0,0.03)]">
          {ACADEMY_DATA.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col justify-center ${
                i !== ACADEMY_DATA.stats.length - 1 ? "lg:border-r lg:border-gray-100" : ""
              } px-2 sm:px-4 text-center lg:text-left`}
            >
              <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#083344] tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs font-semibold text-[#B48222] uppercase tracking-wider mt-1">
                {stat.label}
              </span>
              <span className="text-xs text-[#64748B] mt-0.5 hidden sm:inline-block">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
