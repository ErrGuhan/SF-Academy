"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, MessageSquareQuote } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
            <MessageSquareQuote size={14} />
            Voices of our Excellence
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
            Endorsements & Perspectives
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Distinguished leaders in education and technology share their experiences with SF Academy of Excellence.
          </p>
        </div>

        {/* Testimonials 3 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {ACADEMY_DATA.testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <Quote size={28} className="text-[#B48222]/40" />
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-gray-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#083344]">
                    {t.name}
                  </h4>
                  <p className="text-[11px] text-[#64748B]">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
