"use client";

import React, { useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useCursor } from "./CustomCursor";
import { useAudio } from "../providers/AudioProvider";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  size = "md",
  href,
  icon,
}) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { setCursorState, resetCursor } = useCursor();
  const { playHoverBlip, playMicroClick } = useAudio();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 18, stiffness: 220, mass: 0.2 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Magnetic pull ratio
    x.set(distanceX * 0.35);
    y.set(distanceY * 0.35);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setCursorState("button");
    playHoverBlip();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    resetCursor();
  };

  const handleClick = () => {
    playMicroClick();
    if (onClick) onClick();
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-xs tracking-wider",
    md: "px-6 py-3.5 text-sm tracking-widest",
    lg: "px-8 py-4.5 text-base tracking-widest",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#0B0C10] font-semibold shadow-[0_4px_25px_rgba(212,175,55,0.25)] hover:shadow-[0_6px_35px_rgba(212,175,55,0.45)] border border-[#EADB9F]/40",
    secondary:
      "bg-[#191D26] text-[#F2EFE9] border border-white/10 hover:border-[#D4AF37]/50 hover:bg-[#202531] shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
    outline:
      "bg-transparent text-[#D4AF37] border border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10",
    ghost:
      "bg-transparent text-[#9BA5B4] hover:text-[#F2EFE9] hover:bg-white/[0.04]",
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      className={`relative inline-flex items-center justify-center gap-3 rounded-full uppercase font-mono transition-colors duration-300 cursor-pointer overflow-hidden group select-none ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {/* Background Sheen Reflection */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full pointer-events-none"
        animate={{ translateX: isHovered ? ["100%", "200%"] : "-100%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />

      <span className="relative z-10 flex items-center gap-2.5">
        {children}
        {icon && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }

  return content;
};
