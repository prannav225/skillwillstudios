import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CursorGlow() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
  });

  useEffect(() => {
    if (!shouldRender) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Also handle resizing (optional but robust)
    const mediaQuery = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)",
    );
    const handleMediaChange = (e) => setShouldRender(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [mouseX, mouseY, isVisible, shouldRender]);

  if (!shouldRender) return null;

  return (
    <motion.div
      style={{
        translateX: cursorX,
        translateY: cursorY,
        left: -15,
        top: -15,
      }}
      className={`fixed pointer-events-none z-9999 transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="relative">
        {/* The Core Lens Spot */}
        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-3xl border border-white/5" />

        {/* Subtle Lens Flare Lines */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-px bg-linear-to-r from-transparent via-blue-primary/40 to-transparent rotate-45 scale-150 blur-sm" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-px bg-linear-to-r from-transparent via-blue-primary/20 to-transparent -rotate-45 scale-110 blur-sm" />

        {/* Radial Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-primary/5 rounded-full blur-[80px]" />
      </div>
    </motion.div>
  );
}
