"use client";

import React from "react";
import { motion } from "framer-motion";

export const DirectorSection: React.FC = () => {
  return (
    <section className="relative w-full py-20 sm:py-24 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Clean Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 sm:p-12 md:p-16 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-8"
        >
          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#B48222]" />
              <span className="text-xs font-sans tracking-[0.2em] text-[#B48222] uppercase font-bold">
                DIRECTOR&apos;S PERSPECTIVE
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
              Transforming Learning into an Art
            </h2>
          </div>

          {/* Body Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
            {/* Director Photo */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-md bg-gray-100 max-w-xs mx-auto lg:max-w-none">
                <img
                  src="https://picsum.photos/seed/director/600/600"
                  alt="Director of SF Academy of Excellence"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Two Column Message Text */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-sm sm:text-base text-[#475569] leading-relaxed">
              {/* Column 1 */}
              <div className="space-y-5">
                <p>
                  Education is a beautiful art. However, the art of learning with deep understanding has, unfortunately, become a burden for students today. One of the main reasons is the pressure from parents who expect their children to always come out on top. Wanting them to succeed is not wrong—but the confusion lies in how to help them achieve it.
                </p>
                <p>
                  Group learning in schools alone is not enough. Students need personalized attention, where each subject is taught with focus and care, helping them stay engaged and excel.
                </p>
              </div>

              {/* Column 2 */}
              <div className="space-y-5">
                <p>
                  This is the challenge that SF Academy of Excellence proudly takes on. We strive to transform students&apos; mindsets—shifting their view of education from a burden to a beautiful art. By maintaining individual progress records and providing focused guidance, we motivate every student to reach their full potential.
                </p>
                <p className="font-serif italic font-semibold text-[#083344] leading-relaxed">
                  With experienced teachers and professors, along with a structured, student-centered approach, SF Academy of Excellence is committed to delivering quality education in the best possible way.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
