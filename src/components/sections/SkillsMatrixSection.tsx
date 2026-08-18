"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Brain, Mic, Compass, Code2, Sparkles, HeartHandshake, Layers } from "lucide-react";
import { ACADEMY_DATA } from "@/lib/academyData";

export const SkillsMatrixSection: React.FC = () => {
  const [filter, setFilter] = useState<"All" | "Courses" | "Skills">("All");

  const filteredModules =
    filter === "All"
      ? ACADEMY_DATA.skillModules
      : filter === "Courses"
      ? ACADEMY_DATA.skillModules.filter((m) => m.category === "Academic" || m.category === "Technology")
      : ACADEMY_DATA.skillModules.filter((m) => m.category !== "Academic");

  return (
    <section id="offerings" className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
              <Layers size={12} />
              Our Portfolio
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
              Courses & Skills
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              We provide a diverse range of courses and skill-building modules designed to shape future-ready individuals.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-gray-200 shadow-sm self-start md:self-auto">
            {(["All", "Courses", "Skills"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                  filter === tab
                    ? "bg-[#083344] text-white shadow-sm"
                    : "text-[#475569] hover:text-[#083344]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredModules.map((item, idx) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl p-7 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-md transition-shadow space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-200 text-[11px] font-semibold text-[#B48222] uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <Sparkles size={16} className="text-[#B48222]" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#083344] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 text-xs font-semibold text-[#083344]">
                  Interactive Module Available
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
