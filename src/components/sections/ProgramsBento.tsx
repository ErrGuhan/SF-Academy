"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight, GraduationCap, Atom, Code2, TrendingUp, BookOpen, Languages, Cpu, CheckCircle } from "lucide-react";
import { ACADEMY_DATA, Program } from "@/lib/academyData";
import { ProgramModal } from "../ui/ProgramModal";
import { useCursor } from "../ui/CustomCursor";
import { useAudio } from "../providers/AudioProvider";

export const ProgramsBento: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { setCursorState, resetCursor } = useCursor();
  const { playHoverBlip, playMicroClick } = useAudio();

  const handleTileClick = (program: Program) => {
    playMicroClick();
    setSelectedProgram(program);
  };

  const handleMouseEnter = (id: string) => {
    setHoveredId(id);
    setCursorState("bento", "VIEW PROGRAM");
    playHoverBlip();
  };

  const handleMouseLeave = () => {
    setHoveredId(null);
    resetCursor();
  };

  const science = ACADEMY_DATA.programs.find((p) => p.id === "science-medical")!;
  const tech = ACADEMY_DATA.programs.find((p) => p.id === "technology-computing")!;
  const commerce = ACADEMY_DATA.programs.find((p) => p.id === "commerce-business")!;
  const foundation = ACADEMY_DATA.programs.find((p) => p.id === "foundation-schooling")!;
  const board = ACADEMY_DATA.programs.find((p) => p.id === "board-excellence")!;
  const language = ACADEMY_DATA.programs.find((p) => p.id === "language-mastery")!;
  const valueAdded = ACADEMY_DATA.programs.find((p) => p.id === "value-added-courses")!;

  return (
    <section
      id="programs"
      className="relative w-full py-28 sm:py-36 bg-[#07080C] text-[#F2EFE9] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#10B981]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#06B6D4]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#10B981]/30 text-[10px] font-mono uppercase tracking-[0.25em] text-[#10B981] mb-4">
              <GraduationCap size={12} />
              Curriculum & Specialized Streams
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F2EFE9]">
              Academic Programs & Pathways
            </h2>
          </div>
          <p className="text-sm font-mono text-[#9BA5B4] max-w-md">
            Click any Bento tile to inspect full subject syllabi, competitive entrance roadmaps, and submit 2026–27 admissions inquiries.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px] sm:auto-rows-[340px]">
          {/* Tile 1: Science & Medical Pathway (Group A) - Hero Large 8-col x 2-row */}
          <div
            onClick={() => handleTileClick(science)}
            onMouseEnter={() => handleMouseEnter(science.id)}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-8 md:row-span-2 group relative rounded-3xl overflow-hidden bg-[#0F171A] border border-white/[0.08] hover:border-[#10B981]/60 transition-all duration-500 shadow-2xl cursor-pointer flex flex-col justify-between p-6 sm:p-8"
          >
            {/* Background Photographic Image Layer */}
            <div className="absolute inset-0">
              <img
                src={science.image}
                alt={science.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-25"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091515] via-[#091515]/85 to-[#070B0E]/90" />
            </div>

            {/* Top Bar */}
            <div className="relative z-10 flex items-start justify-between">
              <span className="px-3.5 py-1 rounded-full bg-[#0B0C10]/80 backdrop-blur-md border border-[#10B981]/40 text-[10px] font-mono text-[#10B981] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <Atom size={12} />
                Higher Secondary · Group A
              </span>
              <span className="text-xs font-mono text-[#9BA5B4] bg-[#0B0C10]/70 px-3 py-1 rounded-full backdrop-blur-md">
                NEET & Pure Sciences
              </span>
            </div>

            {/* Center Content */}
            <div className="relative z-10 my-auto py-4">
              <div className="max-w-xl space-y-3">
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F2EFE9] font-medium leading-tight group-hover:text-[#10B981] transition-colors">
                  {science.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-[#10B981] tracking-wider uppercase">
                  {science.stream}
                </p>
                <p className="text-xs sm:text-sm font-sans text-[#9BA5B4] leading-relaxed line-clamp-3">
                  {science.description}
                </p>
              </div>

              {/* Quick tags */}
              <div className="flex flex-wrap gap-2 pt-4">
                {["Advanced Physics Lab", "Organic Chemistry", "Genetics & Zoology", "Calculus & Geometry"].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-[#E2DFD2]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Row */}
            <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <span className="text-xs font-mono text-[#8A99AD]">Faculty: Dr. Aruna Iyer & Team</span>
              <motion.div
                animate={{
                  x: hoveredId === science.id ? 4 : 0,
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#10B981] text-[#0B0C10] font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>Inspect Syllabus</span>
                <ArrowUpRight size={14} />
              </motion.div>
            </div>
          </div>

          {/* Tile 2: Technology & Computing Pathway (Group B) - 4-col x 2-row */}
          <div
            onClick={() => handleTileClick(tech)}
            onMouseEnter={() => handleMouseEnter(tech.id)}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-4 md:row-span-2 group relative rounded-3xl overflow-hidden bg-[#0C151D] border border-white/[0.08] hover:border-[#06B6D4]/60 transition-all duration-500 shadow-2xl cursor-pointer flex flex-col justify-between p-6 sm:p-8"
          >
            <div className="absolute inset-0">
              <img
                src={tech.image}
                alt={tech.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-25"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A131A] via-[#0A131A]/85 to-[#07090D]/90" />
            </div>

            <div className="relative z-10 flex items-start justify-between">
              <span className="px-3.5 py-1 rounded-full bg-[#0B0C10]/80 backdrop-blur-md border border-[#06B6D4]/40 text-[10px] font-mono text-[#06B6D4] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <Code2 size={12} />
                Group B · AI & Tech
              </span>
            </div>

            <div className="relative z-10 my-auto py-3 space-y-3">
              <h3 className="font-serif text-xl sm:text-2xl text-[#F2EFE9] font-medium leading-snug group-hover:text-[#06B6D4] transition-colors">
                {tech.title}
              </h3>
              <p className="text-xs font-mono text-[#06B6D4] tracking-wider uppercase">
                Physics · Chemistry · Maths · Computer Science
              </p>
              <p className="text-xs font-sans text-[#9BA5B4] line-clamp-4 leading-relaxed">
                {tech.tagline} Hands-on training in Python, algorithms, data structures, and engineering entrances.
              </p>

              <div className="space-y-1.5 pt-2 text-[11px] font-mono text-[#8A99AD]">
                <div className="flex items-center gap-2">
                  <CheckCircle size={12} className="text-[#06B6D4]" />
                  <span>JEE Main & BITSAT Preparation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={12} className="text-[#06B6D4]" />
                  <span>AI Systems & Python Coding Lab</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <span className="text-xs font-mono text-[#8A99AD]">Lead: Mr. Rajesh Kumar</span>
              <span className="p-2 rounded-full bg-[#06B6D4] text-[#0B0C10]">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>

          {/* Tile 3: Commerce & Business Pathway (Group C) - 6-col x 1-row */}
          <div
            onClick={() => handleTileClick(commerce)}
            onMouseEnter={() => handleMouseEnter(commerce.id)}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-6 md:row-span-1 group relative rounded-3xl overflow-hidden bg-[#18130B] border border-white/[0.08] hover:border-[#F59E0B]/60 transition-all duration-500 shadow-2xl cursor-pointer flex flex-col justify-between p-6"
          >
            <div className="absolute inset-0">
              <img
                src={commerce.image}
                alt={commerce.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-20"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#130E07] via-[#130E07]/90 to-[#0A0805]/90" />
            </div>

            <div className="relative z-10 flex items-start justify-between">
              <span className="px-3.5 py-1 rounded-full bg-[#0B0C10]/80 backdrop-blur-md border border-[#F59E0B]/40 text-[10px] font-mono text-[#F59E0B] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <TrendingUp size={12} />
                Higher Secondary · Group C
              </span>
              <span className="p-1.5 rounded-full bg-white/10 text-white group-hover:bg-[#F59E0B] group-hover:text-[#0B0C10] transition-colors">
                <ArrowUpRight size={14} />
              </span>
            </div>

            <div className="relative z-10 space-y-1">
              <h3 className="font-serif text-lg sm:text-xl text-[#F2EFE9] font-medium leading-snug group-hover:text-[#F59E0B] transition-colors">
                {commerce.title}
              </h3>
              <p className="text-[11px] font-mono text-[#F59E0B] uppercase tracking-wider">
                Accounts · Commerce · Business Maths · Economics
              </p>
              <p className="text-xs font-sans text-[#9BA5B4] line-clamp-2">
                CA/CS/MBA foundation with corporate finance simulations and startup incubator pitch drills.
              </p>
            </div>
          </div>

          {/* Tile 4: Multilingual Communication Training - 6-col x 1-row */}
          <div
            onClick={() => handleTileClick(language)}
            onMouseEnter={() => handleMouseEnter(language.id)}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-6 md:row-span-1 group relative rounded-3xl overflow-hidden bg-[#0F151E] border border-white/[0.08] hover:border-[#38BDF8]/60 transition-all duration-500 shadow-2xl cursor-pointer flex flex-col justify-between p-6"
          >
            <div className="absolute inset-0">
              <img
                src={language.image}
                alt={language.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-20"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C121A] via-[#0C121A]/90 to-[#070A0F]/90" />
            </div>

            <div className="relative z-10 flex items-start justify-between">
              <span className="px-3.5 py-1 rounded-full bg-[#0B0C10]/80 backdrop-blur-md border border-[#38BDF8]/40 text-[10px] font-mono text-[#38BDF8] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <Languages size={12} />
                Pondicherry Multilingual Center
              </span>
              <span className="p-1.5 rounded-full bg-white/10 text-white group-hover:bg-[#38BDF8] group-hover:text-[#0B0C10] transition-colors">
                <ArrowUpRight size={14} />
              </span>
            </div>

            <div className="relative z-10 space-y-1">
              <h3 className="font-serif text-lg sm:text-xl text-[#F2EFE9] font-medium leading-snug group-hover:text-[#38BDF8] transition-colors">
                {language.title}
              </h3>
              <p className="text-[11px] font-mono text-[#38BDF8] uppercase tracking-wider">
                French · English · Hindi · Tamil
              </p>
              <p className="text-xs font-sans text-[#9BA5B4] line-clamp-2">
                Acoustic phonetics lab, conversational debate, and DELF French certification.
              </p>
            </div>
          </div>
        </div>

        {/* Lower Deck: Foundation Schooling, Board Excellence & Value-Added AI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* Foundation Schooling */}
          <div
            onClick={() => handleTileClick(foundation)}
            onMouseEnter={() => handleMouseEnter(foundation.id)}
            onMouseLeave={handleMouseLeave}
            className="p-6 rounded-3xl bg-[#13111C] border border-white/[0.08] hover:border-[#8B5CF6]/50 transition-all cursor-pointer flex flex-col justify-between group space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono text-[#8B5CF6] bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 uppercase font-semibold">
                Grades 3–8
              </span>
              <BookOpen size={16} className="text-[#8B5CF6]" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-[#F2EFE9] font-medium group-hover:text-[#8B5CF6] transition-colors">
                {foundation.title}
              </h4>
              <p className="text-xs text-[#9BA5B4] mt-1 line-clamp-3">
                {foundation.description}
              </p>
            </div>
            <div className="text-[11px] font-mono text-[#D4AF37] flex items-center gap-1.5">
              <span>View Foundation Modules</span>
              <ArrowUpRight size={13} />
            </div>
          </div>

          {/* Board Exam Excellence */}
          <div
            onClick={() => handleTileClick(board)}
            onMouseEnter={() => handleMouseEnter(board.id)}
            onMouseLeave={handleMouseLeave}
            className="p-6 rounded-3xl bg-[#190E16] border border-white/[0.08] hover:border-[#EC4899]/50 transition-all cursor-pointer flex flex-col justify-between group space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono text-[#EC4899] bg-[#EC4899]/15 border border-[#EC4899]/30 uppercase font-semibold">
                Grades 9–10
              </span>
              <Sparkles size={16} className="text-[#EC4899]" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-[#F2EFE9] font-medium group-hover:text-[#EC4899] transition-colors">
                {board.title}
              </h4>
              <p className="text-xs text-[#9BA5B4] mt-1 line-clamp-3">
                {board.description}
              </p>
            </div>
            <div className="text-[11px] font-mono text-[#EC4899] flex items-center gap-1.5">
              <span>Inspect Board Strategy</span>
              <ArrowUpRight size={13} />
            </div>
          </div>

          {/* Value Added AI & Digital Skills */}
          <div
            onClick={() => handleTileClick(valueAdded)}
            onMouseEnter={() => handleMouseEnter(valueAdded.id)}
            onMouseLeave={handleMouseLeave}
            className="p-6 rounded-3xl bg-[#19150B] border border-white/[0.08] hover:border-[#D4AF37]/50 transition-all cursor-pointer flex flex-col justify-between group space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono text-[#D4AF37] bg-[#D4AF37]/15 border border-[#D4AF37]/30 uppercase font-semibold">
                Future-Ready Skills
              </span>
              <Cpu size={16} className="text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-[#F2EFE9] font-medium group-hover:text-[#D4AF37] transition-colors">
                {valueAdded.title}
              </h4>
              <p className="text-xs text-[#9BA5B4] mt-1 line-clamp-3">
                {valueAdded.description}
              </p>
            </div>
            <div className="text-[11px] font-mono text-[#D4AF37] flex items-center gap-1.5">
              <span>Explore AI & Media Modules</span>
              <ArrowUpRight size={13} />
            </div>
          </div>
        </div>
      </div>

      {/* Program Lightbox Modal */}
      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </section>
  );
};
