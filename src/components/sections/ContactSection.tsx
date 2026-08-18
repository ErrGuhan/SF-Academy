"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send, CheckCircle2, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "Board Exam Excellence (Grades 9–10)",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#083344", "#B48222", "#16A34A", "#F2EFE9"],
    });
  };

  return (
    <section id="contact" className="relative w-full py-20 sm:py-28 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Campus Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
                Connect With Us
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Visit our campus for a personalized counseling session or reach out to us via the form.
              </p>
            </div>

            {/* Contact Pills */}
            <div className="space-y-4">
              {/* Location */}
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-gray-100 shadow-[0_2px_12px_rgb(0,0,0,0.03)]">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#083344] shrink-0">
                  <MapPin size={20} />
                </div>
                <div className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  No 116, M G Road, Muthialpet, Pondicherry-605003 (1st Floor of Anand Studio)
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-gray-100 shadow-[0_2px_12px_rgb(0,0,0,0.03)]">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#083344] shrink-0">
                  <Mail size={20} />
                </div>
                <a
                  href="mailto:sfacademy.2026@gmail.com"
                  className="text-xs sm:text-sm font-medium text-[#083344] hover:text-[#B48222] transition-colors"
                >
                  sfacademy.2026@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-gray-100 shadow-[0_2px_12px_rgb(0,0,0,0.03)]">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#083344] shrink-0">
                  <Phone size={20} />
                </div>
                <a
                  href="tel:+919443440135"
                  className="text-xs sm:text-sm font-medium text-[#083344] hover:text-[#B48222] transition-colors"
                >
                  +91 9443440135
                </a>
              </div>
            </div>

            {/* Map Preview Card */}
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white aspect-[16/9]">
              <iframe
                title="SF Academy of Excellence Campus Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.4913261629853!2d79.83158977583606!3d11.94729903662991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5363d3db264177%3A0xe54c15da07bfbc5e!2sM.G.%20Rd%2C%20Muthialpet%2C%20Puducherry%2C%20605003!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute top-2 left-2">
                <a
                  href="https://maps.google.com/?q=No+116,+M+G+Road,+Muthialpet,+Pondicherry-605003"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-sm text-[11px] font-medium text-[#083344] hover:bg-white shadow-sm flex items-center gap-1.5"
                >
                  <span>Open in Maps</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean White Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-[0_10px_40px_rgb(0,0,0,0.05)]">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 size={48} className="text-[#16A34A] mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-[#083344]">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-[#475569] max-w-sm mx-auto">
                  Thank you for reaching out to SF Academy. We have received your inquiry and will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-gray-100 text-xs font-semibold text-[#083344] hover:bg-gray-200 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-0 py-2.5 text-sm text-[#083344] placeholder-gray-400 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors"
                    />
                  </div>

                  {/* Email Address */}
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
                </div>

                {/* Program of Interest */}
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
                    <option value="Skill & Language Mastery">Skill & Language Mastery</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-widest text-[#475569] uppercase font-bold block">
                    MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-0 py-2.5 text-sm text-[#083344] placeholder-gray-400 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#083344] transition-colors resize-none"
                  />
                </div>

                {/* Send Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#063D4D] hover:bg-[#084D61] text-white font-semibold text-sm tracking-wide transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 active:scale-98"
                  >
                    <span>Send Message</span>
                    <Send size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
