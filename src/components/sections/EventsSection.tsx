"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, ArrowRight, CheckCircle2, X } from "lucide-react";
import { ACADEMY_DATA, AcademyEvent } from "@/lib/academyData";
import confetti from "canvas-confetti";

export const EventsSection: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<AcademyEvent | null>(null);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [attendeeName, setAttendeeName] = useState("");
  const [attendeeEmail, setAttendeeEmail] = useState("");
  const [attendeePhone, setAttendeePhone] = useState("");

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#083344", "#B48222", "#16A34A", "#F2EFE9"],
    });
  };

  return (
    <section id="events" className="relative w-full py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B48222]/30 shadow-sm text-xs font-semibold text-[#B48222] uppercase tracking-wider">
            <Calendar size={14} />
            Stay Connected
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#083344]">
            Event Calendar
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Join us for upcoming workshops, seminars, and academy exhibitions in Pondicherry.
          </p>
        </div>

        {/* Events Cards */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {ACADEMY_DATA.events.map((event) => (
            <div
              key={event.id}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 items-start md:items-center justify-between"
            >
              {/* Date Box */}
              <div className="w-24 h-24 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center shrink-0 text-center">
                <Calendar size={20} className="text-[#B48222] mb-1" />
                <span className="font-bold text-xs text-[#083344]">
                  {event.date.split(",")[0]}
                </span>
                <span className="text-[10px] text-[#64748B]">2026</span>
              </div>

              {/* Info */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-[10px] font-bold text-[#B48222] uppercase">
                    {event.type}
                  </span>
                  <span className="text-xs text-[#64748B] flex items-center gap-1">
                    <Clock size={12} /> {event.time}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#083344]">
                  {event.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569]">
                  {event.description}
                </p>
                <div className="text-xs font-semibold text-[#083344] flex items-center gap-1 pt-1">
                  <MapPin size={13} className="text-[#B48222]" />
                  <span>{event.location} · Pondicherry</span>
                </div>
              </div>

              {/* Register Button */}
              <button
                onClick={() => {
                  setSelectedEvent(event);
                  setRsvpSubmitted(false);
                }}
                className="px-6 py-2.5 rounded-full bg-gray-100 hover:bg-[#083344] text-[#083344] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all shrink-0 flex items-center gap-2"
              >
                <span>Register</span>
                <ArrowRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RSVP Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-50 w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl border border-gray-100"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-xs font-bold text-[#B48222] uppercase tracking-wider">
                  Event Registration
                </span>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-1.5 rounded-full bg-gray-100 text-gray-500 hover:text-gray-800"
                >
                  <X size={16} />
                </button>
              </div>

              {rsvpSubmitted ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 size={42} className="text-[#16A34A] mx-auto" />
                  <h4 className="font-serif text-xl font-bold text-[#083344]">Registration Confirmed!</h4>
                  <p className="text-xs text-[#475569]">
                    We have reserved your seat for <span className="font-semibold text-[#083344]">{selectedEvent.title}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRsvpSubmit} className="space-y-4">
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#083344]">{selectedEvent.title}</h4>
                    <p className="text-xs text-[#64748B]">{selectedEvent.date} · {selectedEvent.time}</p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-sans uppercase font-bold text-[#475569]">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-sans uppercase font-bold text-[#475569]">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="attendee@email.com"
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-sans uppercase font-bold text-[#475569]">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 94883 83333"
                      value={attendeePhone}
                      onChange={(e) => setAttendeePhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl text-[#083344] focus:outline-none focus:border-[#083344]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#083344] hover:bg-[#062835] text-white text-xs font-semibold tracking-wide transition-all shadow-sm"
                  >
                    Confirm Free Registration
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
