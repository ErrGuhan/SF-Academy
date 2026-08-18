"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, ArrowRight, Calendar, X } from "lucide-react";
import { ACADEMY_DATA, BlogPost } from "@/lib/academyData";

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
            <Newspaper size={14} />
            News & Updates
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
            Academy Blog
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Stay updated with educational methodologies, student achievements, and campus developments in Pondicherry.
          </p>
        </div>

        {/* Blog 3-col Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACADEMY_DATA.blogPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div className="aspect-[16/10] overflow-hidden relative bg-gray-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-[#083344] uppercase tracking-wider shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <Calendar size={12} className="text-[#B48222]" />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#083344] group-hover:text-[#B48222] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#475569] line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#083344]">
                  <span>Read More</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reader Lightbox */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-50 w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl space-y-6"
            >
              <div className="relative aspect-[16/9] w-full bg-gray-100">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="px-6 sm:px-8 pb-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-[10px] font-bold text-[#B48222] uppercase">
                    {selectedPost.category}
                  </span>
                  <span className="text-xs text-[#64748B]">{selectedPost.date}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#083344] leading-snug">
                  {selectedPost.title}
                </h3>

                <p className="text-sm text-[#475569] leading-relaxed">
                  {selectedPost.excerpt}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
