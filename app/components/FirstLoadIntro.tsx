// components/FirstLoadIntro.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = { onComplete: () => void };

export default function FirstLoadIntro({ onComplete }: Props) {
  const [phase, setPhase] = useState<"type" | "reveal" | "done">("type");
  const labelRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  // Typewriter for "FADE IN:"
  useEffect(() => {
    let idx = 0;
    const text = "FADE IN:";
    const interval = setInterval(() => {
      if (!labelRef.current) return;
      labelRef.current.textContent = text.slice(0, ++idx);
      if (idx >= text.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("reveal"), 400); // small pause then reveal
      }
    }, 55);
    return () => clearInterval(interval);
  }, []);

  // After reveal animation ends, mark done
  useEffect(() => {
    if (phase !== "reveal") return;
    const timer = setTimeout(() => {
      // start fade-out after reveal
      setPhase("done");
      // ensure onComplete fires after the out animation completes (match duration below)
      setTimeout(() => onComplete(), 650);
    }, 1400); // visible during reveal phase
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "done" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0f0f0f] text-[#eae7d7]"
          style={{ WebkitFontSmoothing: "antialiased" }}
        >
          <div className="text-center px-6">
            <div
              ref={labelRef}
              className="text-sm md:text-base tracking-widest text-[#EAE7D7]/60 mb-6"
              aria-hidden
            />
            <motion.h1
              ref={titleRef}
              initial={{ y: 20, opacity: 0, scale: 0.98 }}
              animate={
                phase === "reveal"
                  ? { y: 0, opacity: 1, scale: 1 }
                  : { y: -20, opacity: 0, scale: 0.98 }
              }
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="font-black text-[10vw] sm:text-[8vw] md:text-[6.5vw] leading-tight tracking-tight text-[#FB3802] uppercase select-none"
            >
              Corey Mandell
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
