"use client";

import React from "react";
import { motion } from "framer-motion";

interface ArtworkVisualProps {
  id: string;
  title: string;
  artist: string;
  year: string;
  accentColor?: string;
  className?: string;
  isHovered?: boolean;
}

export const ArtworkVisual: React.FC<ArtworkVisualProps> = ({
  id,
  title,
  artist,
  year,
  accentColor = "#D4AF37",
  className = "",
  isHovered = false,
}) => {
  // Render bespoke artistic archival graphics for each historic artwork
  switch (id) {
    case "pink-floyd-gerald-scarfe":
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#160E0E] flex items-center justify-center ${className}`}>
          {/* Gerald Scarfe Expressionist Graphic Composition */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#451212]/80 via-[#1C0F0F] to-[#0A0707]" />
          
          {/* Animated Wall Bricks Pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="brick-pattern" width="60" height="24" patternUnits="userSpaceOnUse">
                <path d="M 0 0 L 60 0 M 0 12 L 60 12 M 0 24 L 60 24 M 0 0 L 0 12 M 30 12 L 30 24 M 60 0 L 60 12" stroke="#E05A47" strokeWidth="1" fill="none" opacity="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#brick-pattern)" />
          </svg>

          {/* Iconic Gerald Scarfe Screaming Face & Marching Hammers Motif */}
          <motion.div 
            animate={{ scale: isHovered ? 1.08 : 1, rotate: isHovered ? -1 : 0 }}
            transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
            className="relative z-10 w-4/5 h-4/5 flex flex-col items-center justify-center text-center select-none"
          >
            <svg viewBox="0 0 300 300" className="w-full max-w-[280px] drop-shadow-[0_20px_40px_rgba(224,90,71,0.35)]">
              {/* Marching Red Hammers Silhouette */}
              <g transform="translate(40, 20) scale(0.7)" fill="#E05A47" opacity="0.85">
                <path d="M 50 120 L 70 80 L 100 80 L 120 120 L 95 120 L 95 240 L 75 240 L 75 120 Z" />
                <path d="M 130 120 L 150 80 L 180 80 L 200 120 L 175 120 L 175 240 L 155 240 L 155 120 Z" opacity="0.7" />
              </g>
              {/* Screaming Face Surreal Silhouette */}
              <circle cx="150" cy="140" r="70" fill="#1C1818" stroke="#E05A47" strokeWidth="3" strokeDasharray="4 2" />
              <path d="M 110 130 Q 150 190 190 130 Q 150 240 110 130 Z" fill="#E05A47" opacity="0.9" />
              <circle cx="125" cy="115" r="8" fill="#F2EFE9" />
              <circle cx="175" cy="115" r="8" fill="#F2EFE9" />
              <circle cx="125" cy="115" r="3" fill="#0B0C10" />
              <circle cx="175" cy="115" r="3" fill="#0B0C10" />
              {/* Scarfe Splatters */}
              <path d="M 80 70 Q 150 40 220 80 Q 260 140 230 220" stroke="#FF4D36" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </svg>
            <div className="mt-2 text-xs tracking-[0.25em] text-[#E05A47] font-mono uppercase font-semibold">
              Original Gerald Scarfe Archive · 1982
            </div>
          </motion.div>

          {/* Film Grain & Scratches Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-[#0B0C10]/40 pointer-events-none" />
        </div>
      );

    case "jimi-hendrix-monterey-1967":
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#181109] flex items-center justify-center ${className}`}>
          {/* Fiery Sunset & Stage Lights Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-[#F59E0B]/50 via-[#78350F]/40 to-[#0F0D0A]" />
          
          {/* Flame Embers Particles */}
          <motion.div 
            animate={{ 
              backgroundPosition: isHovered ? ["0% 0%", "100% 100%"] : "0% 0%",
              scale: isHovered ? 1.06 : 1 
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center"
          >
            <svg viewBox="0 0 260 320" className="w-full max-w-[240px] drop-shadow-[0_15px_30px_rgba(245,158,11,0.4)]">
              {/* Stage Backlight Cone */}
              <polygon points="130,0 30,320 230,320" fill="url(#stage-beam)" opacity="0.35" />
              <defs>
                <linearGradient id="stage-beam" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="fire-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#DC2626" />
                </radialGradient>
              </defs>

              {/* Kneeling Hendrix Silhouette */}
              <path d="M 130 140 C 120 130 110 135 105 150 C 95 180 85 220 90 260 L 170 260 C 175 220 165 180 155 150 C 150 135 140 130 130 140 Z" fill="#0D0E12" />
              {/* Afro Silhouette */}
              <circle cx="130" cy="120" r="28" fill="#0D0E12" />
              {/* Burning Stratocaster Guitar on Ground */}
              <g transform="translate(130, 240) rotate(-25)">
                <rect x="-40" y="-8" width="80" height="16" rx="4" fill="#1C1E24" />
                <rect x="35" y="-3" width="55" height="6" fill="#382E2B" />
                {/* Rising Flames */}
                <path d="M -30 -10 Q -20 -60 -15 -30 Q -5 -90 10 -40 Q 25 -70 30 -10 Z" fill="url(#fire-glow)" opacity="0.95" />
              </g>
            </svg>
            <div className="mt-4 text-[11px] tracking-[0.3em] text-[#F59E0B] font-mono uppercase font-semibold">
              Ed Caraeff Master Negative · Monterey 1967
            </div>
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent pointer-events-none" />
        </div>
      );

    case "beatles-pillow-fight-paris-1964":
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0F141C] flex items-center justify-center ${className}`}>
          {/* Vintage French Hotel Suite Monochrome with Blue Tint */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#1E293B]/70 via-[#0F172A] to-[#0A0D14]" />
          
          <motion.div 
            animate={{ scale: isHovered ? 1.06 : 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center"
          >
            {/* Feathers Flying & 4 Joyful Figures Graphic */}
            <svg viewBox="0 0 320 220" className="w-full max-w-[290px] drop-shadow-[0_15px_30px_rgba(56,189,248,0.25)]">
              {/* Hotel George V Parisian Headboard Outline */}
              <path d="M 30 180 C 30 130 100 110 160 110 C 220 110 290 130 290 180 Z" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />
              
              {/* 4 Beatles Dynamic Joyful Silhouettes in Motion */}
              {/* John */}
              <circle cx="80" cy="110" r="16" fill="#E2E8F0" />
              <path d="M 65 125 Q 80 170 95 125 Z" fill="#CBD5E1" />
              {/* Paul mid-swing */}
              <circle cx="130" cy="85" r="16" fill="#F8FAFC" />
              <path d="M 115 100 L 145 100 L 140 160 L 120 160 Z" fill="#E2E8F0" />
              {/* George */}
              <circle cx="190" cy="95" r="16" fill="#E2E8F0" />
              <path d="M 175 110 Q 190 165 205 110 Z" fill="#CBD5E1" />
              {/* Ringo */}
              <circle cx="240" cy="120" r="15" fill="#F8FAFC" />
              <path d="M 225 135 L 255 135 L 250 180 L 230 180 Z" fill="#E2E8F0" />

              {/* Exploding Feathers in Midair */}
              <g fill="#F8FAFC" opacity="0.8">
                <ellipse cx="110" cy="60" rx="6" ry="2" transform="rotate(30 110 60)" />
                <ellipse cx="160" cy="50" rx="8" ry="3" transform="rotate(-45 160 50)" />
                <ellipse cx="210" cy="65" rx="5" ry="2" transform="rotate(15 210 65)" />
                <ellipse cx="140" cy="120" rx="7" ry="2.5" transform="rotate(-20 140 120)" />
                <ellipse cx="70" cy="80" rx="5" ry="2" transform="rotate(60 70 80)" />
                <ellipse cx="260" cy="90" rx="6" ry="2" transform="rotate(-30 260 90)" />
              </g>
            </svg>
            <div className="mt-3 text-[11px] tracking-[0.25em] text-[#38BDF8] font-mono uppercase font-semibold">
              Harry Benson CBE Archive · Paris 1964
            </div>
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent pointer-events-none" />
        </div>
      );

    case "carlos-santana-altamont-1969":
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#140E1B] flex items-center justify-center ${className}`}>
          {/* Psychedelic Stage Lighting Violet & Amber */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#6D28D9]/40 via-[#2E1065]/40 to-[#0A0710]" />
          
          <motion.div 
            animate={{ scale: isHovered ? 1.06 : 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center"
          >
            <svg viewBox="0 0 260 260" className="w-full max-w-[220px] drop-shadow-[0_15px_30px_rgba(167,139,250,0.35)]">
              {/* Sunburst Psychedelic Wave Lines */}
              <g stroke="#A78BFA" strokeWidth="1.2" opacity="0.35" fill="none">
                <circle cx="130" cy="130" r="100" />
                <circle cx="130" cy="130" r="75" strokeDasharray="4 4" />
                <circle cx="130" cy="130" r="50" />
              </g>

              {/* Jim Marshall Style Santana Silhouette with SG Special */}
              <circle cx="130" cy="85" r="22" fill="#E9D5FF" />
              <path d="M 105 110 L 155 110 L 165 210 L 95 210 Z" fill="#C4B5FD" opacity="0.9" />
              {/* Gibson SG Red Angled Silhouette */}
              <g transform="translate(130, 150) rotate(-40)">
                <rect x="-35" y="-12" width="70" height="24" rx="6" fill="#DC2626" />
                <rect x="30" y="-4" width="60" height="8" fill="#1E1B4B" />
              </g>
            </svg>
            <div className="mt-3 text-[11px] tracking-[0.25em] text-[#A78BFA] font-mono uppercase font-semibold">
              Jim Marshall Photography LLC · Altamont 1969
            </div>
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent pointer-events-none" />
        </div>
      );

    case "rolling-stones-exile-main-st":
    default:
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#161014] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#BE185D]/30 via-[#4C0519]/30 to-[#0D0A0C]" />
          
          <motion.div 
            animate={{ scale: isHovered ? 1.06 : 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center"
          >
            {/* Film Contact Sheet Grid Overlay */}
            <div className="grid grid-cols-3 gap-1.5 p-3 rounded bg-black/50 border border-pink-500/20 max-w-[240px]">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-14 h-14 bg-[#231A21] rounded flex items-center justify-center border border-pink-400/20 text-[9px] font-mono text-pink-300/60">
                  #{i + 1}A
                </div>
              ))}
            </div>
            <div className="mt-3 text-[11px] tracking-[0.25em] text-[#EC4899] font-mono uppercase font-semibold">
              Norman Seeff Studio Archive · 1972
            </div>
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent pointer-events-none" />
        </div>
      );
  }
};
