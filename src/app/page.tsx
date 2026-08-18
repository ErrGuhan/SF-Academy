"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { DirectorSection } from "@/components/sections/DirectorSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { SkillsMatrixSection } from "@/components/sections/SkillsMatrixSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { EventsSection } from "@/components/sections/EventsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AdmissionsHub } from "@/components/sections/AdmissionsHub";
import { FaqSection } from "@/components/sections/FaqSection";
import { CareersSection } from "@/components/sections/CareersSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { GlobalSearchModal } from "@/components/ui/GlobalSearchModal";
import { ProgramModal } from "@/components/ui/ProgramModal";
import { Program } from "@/lib/academyData";

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [modalProgram, setModalProgram] = useState<Program | null>(null);

  const scrollToPrograms = () => {
    const el = document.getElementById("programs");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAdmissions = () => {
    const el = document.getElementById("admissions");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen bg-[#FAF9F5] text-[#083344] overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenApply={scrollToAdmissions}
      />

      {/* 2. Hero Section with Real Campus Photo & Stats */}
      <HeroSection
        onExploreClick={scrollToPrograms}
        onApplyClick={scrollToAdmissions}
      />

      {/* 3. About Section (A New Vision for Learning in Pondicherry) */}
      <AboutSection />

      {/* 4. Director's Perspective (Transforming Learning into an Art) */}
      <DirectorSection />

      {/* 5. Academic Programs, Streams & Skill Mastery (Curriculum & Learning Outcomes) */}
      <ProgramsSection />

      {/* 6. Courses & Skills Matrix (Our Portfolio) */}
      <SkillsMatrixSection />

      {/* 7. Photo & Video Gallery (Visual Journey) */}
      <GallerySection />

      {/* 8. Event Calendar (Stay Connected) */}
      <EventsSection />

      {/* 9. Academy Blog (News & Updates) */}
      <BlogSection />

      {/* 10. Voices of our Excellence (Testimonials) */}
      <TestimonialsSection />

      {/* 11. Admissions 2026-27 (Simple Steps to Your Future & Application Desk) */}
      <AdmissionsHub />

      {/* 12. Frequently Asked Questions */}
      <FaqSection />

      {/* 13. Current Vacancies & Careers Form */}
      <CareersSection />

      {/* 14. Connect With Us (Campus Coordinates & Inquiry Form) */}
      <ContactSection />

      {/* 15. Clean Modular Footer & Legal Modals */}
      <Footer />

      {/* Search Engine Modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProgram={(program) => setModalProgram(program)}
      />

      {/* Program Detail Lightbox */}
      <ProgramModal
        program={modalProgram}
        onClose={() => setModalProgram(null)}
      />
    </main>
  );
}
