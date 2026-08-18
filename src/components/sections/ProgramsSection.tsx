"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, GraduationCap, CheckCircle2, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

interface ProgramDetailData {
  id: string;
  title: string;
  categoryBadge: string;
  description: string;
  curriculum: string[];
  outcomes: string[];
}

const PROGRAM_DETAILS: ProgramDetailData[] = [
  {
    id: "higher-secondary",
    title: "Higher Secondary Streams",
    categoryBadge: "Grades 11–12 Specialized Pathways",
    description:
      "Specialized pathways in Science, Computing, and Commerce designed to provide deep subject knowledge and career-readiness for higher education.",
    curriculum: [
      "Science & Medical Pathway (Group A)",
      "Technology & Computing Pathway (Group B)",
      "Commerce & Business Pathway (Group C)",
      "Career-Oriented Subject Mastery",
      "Practical & Project-Based Learning",
    ],
    outcomes: [
      "In-depth Subject Knowledge",
      "Preparation for Professional Courses",
      "Analytical & Problem Solving Skills",
      "Clear Career Roadmap",
    ],
  },
  {
    id: "academic-programs",
    title: "Academic Programs",
    categoryBadge: "Primary & Middle School Excellence",
    description:
      "Comprehensive coverage for Primary & Middle School, including Foundation Schooling (Grades 3–8) and Board Exam Excellence (Grades 9–10) with focused secondary level preparation.",
    curriculum: [
      "Board Exam Excellence (Grades 9–10)",
      "Foundation Schooling (Grades 3–8)",
      "SSLC & CBSE Patterns",
      "Focused Secondary Level Preparation",
      "Conceptual Clarity Sessions",
    ],
    outcomes: [
      "Strong Academic Foundation",
      "Excellence in Board Examinations",
      "Readiness for Higher Secondary",
      "Disciplined Learning Habits",
    ],
  },
  {
    id: "skill-language",
    title: "Skill & Language Mastery",
    categoryBadge: "Holistic & Future-Ready Skills",
    description:
      "Short and crispy modules for Multilingual Communication, Core Learning Skills, and Personal Development to shape future-ready individuals.",
    curriculum: [
      "Multilingual Communication Training",
      "Core Learning Skills",
      "Personal & Communication Development",
      "Future-Ready Skills",
      "Holistic Development",
    ],
    outcomes: [
      "Global Communication Proficiency",
      "Enhanced Cognitive Abilities",
      "Confident Public Speaking",
      "Effective Time & Stress Management",
    ],
  },
];

export const ProgramsSection: React.FC = () => {
  const [selectedProgramId, setSelectedProgramId] = useState<string>("higher-secondary");

  const currentProgram =
    PROGRAM_DETAILS.find((p) => p.id === selectedProgramId) || PROGRAM_DETAILS[0];

  return (
    <section id="programs" className="relative w-full py-20 sm:py-24 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Navigation Selector Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {PROGRAM_DETAILS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProgramId(p.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  selectedProgramId === p.id
                    ? "bg-[#083344] text-white shadow-sm"
                    : "bg-white text-[#475569] hover:bg-gray-100/80 border border-gray-200"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              const nextIndex =
                (PROGRAM_DETAILS.findIndex((p) => p.id === selectedProgramId) + 1) %
                PROGRAM_DETAILS.length;
              setSelectedProgramId(PROGRAM_DETAILS[nextIndex].id);
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#B48222] hover:text-[#8A6714] transition-colors"
          >
            <span>Next Program</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Selected Program Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProgram.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="space-y-8"
          >
            {/* Top Back Link */}
            <div>
              <button
                onClick={() => {
                  const el = document.getElementById("offerings");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#B48222] hover:text-[#8A6714] transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Back to All Programs</span>
              </button>
            </div>

            {/* Title & Description */}
            <div className="space-y-3 max-w-3xl">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
                {currentProgram.title}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {currentProgram.description}
              </p>
            </div>

            {/* Two Clean White Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-4">
              {/* Left Card: Curriculum */}
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] space-y-6">
                <div className="flex items-center gap-3">
                  <BookOpen size={20} className="text-[#083344]" />
                  <h3 className="font-serif text-xl font-bold text-[#083344]">
                    Curriculum
                  </h3>
                </div>

                <ul className="space-y-4 text-sm sm:text-base text-[#475569]">
                  {currentProgram.curriculum.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48222] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Card: Learning Outcomes */}
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] space-y-6">
                <div className="flex items-center gap-3">
                  <GraduationCap size={22} className="text-[#083344]" />
                  <h3 className="font-serif text-xl font-bold text-[#083344]">
                    Learning Outcomes
                  </h3>
                </div>

                <ul className="space-y-4 text-sm sm:text-base text-[#475569]">
                  {currentProgram.outcomes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
