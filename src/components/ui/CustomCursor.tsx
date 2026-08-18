"use client";

import React, { useEffect, useState, createContext, useContext } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorType = "default" | "bento" | "three-d" | "button" | "drag" | "zoom" | "hidden";

interface CursorContextType {
  cursorType: CursorType;
  cursorText: string;
  setCursorState: (type: CursorType, text?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextType>({
  cursorType: "default",
  cursorText: "",
  setCursorState: () => {},
  resetCursor: () => {},
});

export const useCursor = () => useContext(CursorContext);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorType, setCursorType] = useState<CursorType>("default");
  const [cursorText, setCursorText] = useState("");

  const setCursorState = (type: CursorType, text: string = "") => {
    setCursorType(type);
    setCursorText(text);
  };

  const resetCursor = () => {
    setCursorType("default");
    setCursorText("");
  };

  return (
    <CursorContext.Provider value={{ cursorType, cursorText, setCursorState, resetCursor }}>
      {children}
      <CustomCursorRenderer cursorType={cursorType} cursorText={cursorText} />
    </CursorContext.Provider>
  );
};

const CustomCursorRenderer: React.FC<{ cursorType: CursorType; cursorText: string }> = ({
  cursorType,
  cursorText,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Ultra-smooth spring physics for trailing outer ring
  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.5 });

  useEffect(() => {
    // Check touch screen or reduced motion
    const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasTouch || prefersReducedMotion) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (isTouchDevice || !isVisible || cursorType === "hidden") {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Central Sharp Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#D4AF37] mix-blend-difference pointer-events-none z-50"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: cursorType === "bento" || cursorType === "three-d" ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Dynamic Contextual Morphing Outer Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-40 flex items-center justify-center text-center backdrop-blur-[2px]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width:
            cursorType === "bento"
              ? 110
              : cursorType === "three-d"
              ? 120
              : cursorType === "zoom"
              ? 80
              : cursorType === "button"
              ? 48
              : 32,
          height:
            cursorType === "bento"
              ? 38
              : cursorType === "three-d"
              ? 38
              : cursorType === "zoom"
              ? 38
              : cursorType === "button"
              ? 48
              : 32,
          borderRadius: 9999,
          backgroundColor:
            cursorType === "bento"
              ? "rgba(212, 175, 55, 0.95)"
              : cursorType === "three-d"
              ? "rgba(18, 20, 26, 0.85)"
              : cursorType === "button"
              ? "rgba(212, 175, 55, 0.18)"
              : "rgba(212, 175, 55, 0.08)",
          borderColor:
            cursorType === "bento"
              ? "#D4AF37"
              : cursorType === "three-d"
              ? "rgba(212, 175, 55, 0.6)"
              : "rgba(212, 175, 55, 0.4)",
          borderWidth: 1,
          boxShadow:
            cursorType === "bento"
              ? "0 0 20px rgba(212, 175, 55, 0.45)"
              : cursorType === "three-d"
              ? "0 0 20px rgba(0, 0, 0, 0.8)"
              : "0 0 10px rgba(212, 175, 55, 0.15)",
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 28,
        }}
      >
        {cursorType === "bento" && (
          <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-[#0B0C10] px-2 select-none">
            {cursorText || "VIEW ARTIFACT"}
          </span>
        )}

        {cursorType === "three-d" && (
          <span className="text-[9px] font-mono tracking-widest font-semibold uppercase text-[#F2EFE9] px-2 flex items-center gap-1 select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            {cursorText || "ORBIT 3D"}
          </span>
        )}

        {cursorType === "zoom" && (
          <span className="text-[9px] font-mono tracking-wider font-semibold uppercase text-[#F2EFE9] select-none">
            INSPECT
          </span>
        )}
      </motion.div>
    </div>
  );
};
