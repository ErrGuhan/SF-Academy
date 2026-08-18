"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
            <HelpCircle size={14} />
            Support & Clarifications
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Find answers to common questions about our curriculum, admissions, and campus life in Pondicherry.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {ACADEMY_DATA.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgb(0,0,0,0.02)] overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 group"
                >
                  <span className="font-serif text-base sm:text-lg text-[#083344] font-bold group-hover:text-[#B48222] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#64748B] transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-[#B48222]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
