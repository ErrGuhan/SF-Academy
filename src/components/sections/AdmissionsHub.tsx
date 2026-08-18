"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, CheckCircle2, Send, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export const AdmissionsHub: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    program: "Board Exam Excellence (Grades 9–10)",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#083344", "#B48222", "#16A34A", "#F2EFE9"],
    });
  };

  const steps = [
    {
      num: "01",
      title: "Inquiry & Counseling",
      desc: "Connect with our academic counselors to understand our curriculum and offerings.",
    },
    {
      num: "02",
      title: "Application Submission",
      desc: "Fill out the admission form with student details and select the desired program.",
    },
    {
      num: "03",
      title: "Enrollment & Orientation",
      desc: "Complete registration and join our welcoming orientation session.",
    },
  ];

  return (
    <section id="admissions" className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
            <GraduationCap size={14} />
            Admissions 2026-27
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
            Simple Steps to Your Future
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Join the SF Academy of Excellence and experience a learning environment that shapes future leaders.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] space-y-4"
            >
              <span className="font-serif text-3xl font-bold text-[#B48222] block">
                {step.num}
              </span>
              <h3 className="font-serif text-xl font-bold text-[#083344]">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Admission Form Card */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-[0_10px_40px_rgb(0,0,0,0.05)]">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 size={48} className="text-[#16A34A] mx-auto" />
              <h3 className="font-serif text-2xl font-bold text-[#083344]">
                Application Submitted Successfully!
              </h3>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                Thank you for applying to SF Academy of Excellence. Our admissions office will review your details and contact you for the next steps.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full bg-gray-100 text-xs font-semibold text-[#083344] hover:bg-gray-200 transition-colors"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <h3 className="font-serif text-2xl font-bold text-[#083344]">
                  Admission Form
                </h3>
                <p className="text-xs text-[#64748B]">Fill out the details below to begin the admission process.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                    STUDENT NAME
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Student's Full Name"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="w-full px-0 py-2.5 text-sm text-[#083344] placeholder-gray-400 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                    PARENT/GUARDIAN NAME
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Parent's Full Name"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full px-0 py-2.5 text-sm text-[#083344] placeholder-gray-400 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-0 py-2.5 text-sm text-[#083344] placeholder-gray-400 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                    PHONE NUMBER
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 94883 83333"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-0 py-2.5 text-sm text-[#083344] placeholder-gray-400 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                  PROGRAM OF INTEREST
                </label>
                <select
                  value={formData.program}
                  onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  className="w-full px-0 py-2.5 text-sm text-[#083344] bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors cursor-pointer"
                >
                  <option value="Board Exam Excellence (Grades 9–10)">Board Exam Excellence (Grades 9–10)</option>
                  <option value="Foundation Schooling (Grades 3–8)">Foundation Schooling (Grades 3–8)</option>
                  <option value="Science & Medical Pathway (Group A)">Science & Medical Pathway (Group A)</option>
                  <option value="Technology & Computing Pathway (Group B)">Technology & Computing Pathway (Group B)</option>
                  <option value="Commerce & Business Pathway (Group C)">Commerce & Business Pathway (Group C)</option>
                  <option value="Value Added Courses (Photography, AI, Web, etc.)">Value Added Courses (Photography, AI, Web, etc.)</option>
                  <option value="Multilingual Communication Training">Multilingual Communication Training</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                  ADDITIONAL MESSAGE (OPTIONAL)
                </label>
                <textarea
                  rows={3}
                  placeholder="Any specific questions or requests..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-0 py-2.5 text-sm text-[#083344] placeholder-gray-400 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors resize-none"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#8A6714] hover:bg-[#72540F] text-white font-semibold text-sm tracking-wide transition-all shadow-sm hover:shadow flex items-center justify-center gap-2"
                >
                  <span>Submit Application</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
