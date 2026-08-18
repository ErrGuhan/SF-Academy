"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, ChevronDown, Send, CheckCircle2 } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";
import confetti from "canvas-confetti";

export const CareersSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [appliedRole, setAppliedRole] = useState<string>("");
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleApply = (role: string) => {
    setAppliedRole(role);
    const formElement = document.getElementById("career-application-form");
    formElement?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#083344", "#B48222", "#16A34A", "#F2EFE9"],
    });
  };

  return (
    <section id="careers" className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
            <Briefcase size={14} />
            Join Our Team
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
            Current Vacancies
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Become a part of an innovative learning community dedicated to shaping the future leaders of tomorrow.
          </p>
        </div>

        {/* Vacancy Accordion Cards */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {ACADEMY_DATA.careers.map((job) => {
            const isExpanded = expandedId === job.id;
            return (
              <div
                key={job.id}
                className="bg-white rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] overflow-hidden"
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? null : job.id)}
                  className="p-6 sm:p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-[10px] font-bold text-[#B48222] uppercase">
                        {job.type}
                      </span>
                      <span className="text-xs text-[#64748B] flex items-center gap-1">
                        <MapPin size={12} /> {job.location}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#083344]">
                      {job.role}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApply(job.role);
                      }}
                      className="px-5 py-2 rounded-full bg-[#8A6714] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#72540F] transition-colors shadow-sm"
                    >
                      Apply Now
                    </button>
                    <ChevronDown
                      size={18}
                      className={`text-[#64748B] transition-transform duration-300 ${
                        isExpanded ? "rotate-180 text-[#B48222]" : ""
                      }`}
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="px-6 sm:px-8 pb-8 text-xs sm:text-sm text-[#475569] border-t border-gray-100 pt-4 space-y-4"
                    >
                      <p>{job.description}</p>
                      <div className="space-y-2">
                        <span className="font-bold text-[#083344] block">Requirements:</span>
                        <ul className="space-y-1 list-disc list-inside">
                          {job.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Application Form */}
        <div
          id="career-application-form"
          className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-[0_10px_40px_rgb(0,0,0,0.05)] space-y-6"
        >
          <div className="space-y-1 text-center">
            <h4 className="font-serif text-2xl font-bold text-[#083344]">
              Application Form
            </h4>
            <p className="text-xs text-[#64748B]">
              Fill out the form below to apply for a position.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-6 text-center space-y-2">
              <CheckCircle2 size={40} className="text-[#16A34A] mx-auto" />
              <h5 className="font-serif text-lg font-bold text-[#083344]">Application Received!</h5>
              <p className="text-xs text-[#475569]">
                Thank you, {applicantName}. We will review your profile and contact you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-sans uppercase font-bold text-[#475569]">Position / Role</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Science & Physics Faculty"
                  value={appliedRole}
                  onChange={(e) => setAppliedRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-sans uppercase font-bold text-[#475569]">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-sans uppercase font-bold text-[#475569]">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 94883 83333"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-sans uppercase font-bold text-[#475569]">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="applicant@email.com"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#083344] hover:bg-[#062835] text-white text-xs font-semibold tracking-wide transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <span>Submit Application</span>
                <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
