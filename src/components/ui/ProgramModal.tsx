"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, GraduationCap, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { Program } from "@/lib/academyData";
import confetti from "canvas-confetti";

interface ProgramModalProps {
  program: Program | null;
  onClose: () => void;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({ program, onClose }) => {
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applied, setApplied] = useState(false);

  if (!program) return null;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#083344", "#B48222", "#16A34A", "#F2EFE9"],
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative z-50 w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-2xl space-y-6 max-h-[88vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-gray-100 pb-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#B48222] uppercase tracking-wider">
                {program.badge}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#083344]">
                {program.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-gray-100 text-gray-500 hover:text-gray-800"
            >
              <X size={18} />
            </button>
          </div>

          <p className="text-sm text-[#475569] leading-relaxed">
            {program.description}
          </p>

          {/* Curriculum & Learning Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Curriculum */}
            <div className="bg-gray-50 rounded-2xl p-6 space-y-4 border border-gray-100">
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} className="text-[#083344]" />
                <h4 className="font-serif text-lg font-bold text-[#083344]">
                  Curriculum Highlights
                </h4>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#475569]">
                {program.curriculum.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B48222] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learning Outcomes */}
            <div className="bg-gray-50 rounded-2xl p-6 space-y-4 border border-gray-100">
              <div className="flex items-center gap-2.5">
                <GraduationCap size={20} className="text-[#083344]" />
                <h4 className="font-serif text-lg font-bold text-[#083344]">
                  Learning Outcomes
                </h4>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#475569]">
                {program.outcomes.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Apply Form */}
          <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-gray-200/80 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#083344]">
              Inquire / Apply for {program.title}
            </h4>

            {applied ? (
              <div className="py-4 text-center space-y-2">
                <CheckCircle2 size={36} className="text-[#16A34A] mx-auto" />
                <p className="text-sm font-bold text-[#083344]">
                  Inquiry Received!
                </p>
                <p className="text-xs text-[#475569]">
                  Our counseling desk will contact you regarding enrollment details.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Student Name"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="px-3.5 py-2.5 text-xs bg-white border border-gray-300 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                />
                <input
                  type="email"
                  required
                  placeholder="Parent Email"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="px-3.5 py-2.5 text-xs bg-white border border-gray-300 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#8A6714] hover:bg-[#72540F] text-white text-xs font-semibold tracking-wide transition-all shadow-sm"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
