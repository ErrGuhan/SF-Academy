"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, BookOpen, Users, Calendar, ArrowRight } from "lucide-react";
import { ACADEMY_DATA, Program } from "@/lib/academyData";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProgram?: (program: Program) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProgram,
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  const filteredPrograms = ACADEMY_DATA.programs.filter(
    (p) =>
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery) ||
      p.curriculum.some((c) => c.toLowerCase().includes(normalizedQuery)) ||
      p.category.toLowerCase().includes(normalizedQuery)
  );

  const filteredFaculty = ACADEMY_DATA.facultyList.filter(
    (f) =>
      f.name.toLowerCase().includes(normalizedQuery) ||
      f.department.toLowerCase().includes(normalizedQuery) ||
      f.role.toLowerCase().includes(normalizedQuery)
  );

  const hasResults = filteredPrograms.length > 0 || filteredFaculty.length > 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.2 }}
          className="relative z-50 w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden mb-16 border border-gray-100"
        >
          {/* Search Bar */}
          <div className="flex items-center px-6 py-4 border-b border-gray-100 gap-3 bg-gray-50/50">
            <Search size={18} className="text-[#083344] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search programs, subjects, faculty, or admissions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-[#083344] text-sm placeholder-gray-400 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="p-1 rounded-md text-gray-400 hover:text-gray-600"
              >
                <X size={15} />
              </button>
            )}
            <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-gray-200 text-[10px] font-mono text-gray-600">
              ESC
            </kbd>
          </div>

          {/* Results */}
          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
            {!query ? (
              <div className="space-y-3">
                <span className="text-[11px] font-sans font-bold text-gray-500 uppercase tracking-wider block">
                  Quick Access Programs
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {ACADEMY_DATA.programs.slice(0, 4).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onClose();
                        onSelectProgram?.(p);
                      }}
                      className="p-3 rounded-2xl bg-gray-50 hover:bg-[#B48222]/10 text-left border border-gray-100 text-[#083344] hover:text-[#B48222] transition-colors flex items-center justify-between font-medium"
                    >
                      <span className="truncate">{p.title}</span>
                      <ArrowRight size={13} className="shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              </div>
            ) : !hasResults ? (
              <div className="text-center py-12 space-y-1">
                <p className="text-sm font-medium text-[#083344]">
                  No results found for &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs text-gray-500">
                  Try searching for &quot;Science&quot;, &quot;Foundation&quot;, &quot;French&quot;, or &quot;Board&quot;.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredPrograms.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-[#083344] uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen size={13} />
                      Academic Programs ({filteredPrograms.length})
                    </span>
                    <div className="space-y-2">
                      {filteredPrograms.map((program) => (
                        <div
                          key={program.id}
                          onClick={() => {
                            onClose();
                            onSelectProgram?.(program);
                          }}
                          className="p-3.5 rounded-2xl bg-gray-50 hover:bg-[#B48222]/10 border border-gray-100 cursor-pointer transition-colors flex items-center justify-between group"
                        >
                          <div className="space-y-0.5">
                            <span className="text-xs font-serif font-bold text-[#083344] group-hover:text-[#B48222] block">
                              {program.title}
                            </span>
                            <span className="text-[11px] text-gray-500 line-clamp-1">
                              {program.tagline}
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-[#B48222]">
                            View Details
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filteredFaculty.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-[#083344] uppercase tracking-wider flex items-center gap-1.5">
                      <Users size={13} />
                      Faculty ({filteredFaculty.length})
                    </span>
                    <div className="space-y-2">
                      {filteredFaculty.map((f) => (
                        <div
                          key={f.name}
                          className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3"
                        >
                          <img
                            src={f.image}
                            alt={f.name}
                            className="w-9 h-9 rounded-full object-cover border border-gray-200"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="text-xs font-bold text-[#083344] block">
                              {f.name}
                            </span>
                            <span className="text-[10px] text-gray-500">
                              {f.role} · {f.department}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
