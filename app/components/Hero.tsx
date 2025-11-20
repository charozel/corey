// components/Hero.tsx
"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  // subtle entrance for headline when component mounts
  useEffect(() => {
    // nothing needed — framer-motion handles animations declaratively
  }, []);

  return (
    <section className="relative w-full min-h-screen  text-[#eae7d7] overflow-hidden">
      {/* Grain + vignette overlay (stronger visible grain) */}
    

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-36 flex flex-col md:flex-row items-start gap-12">
        {/* Left column — headline + subtext */}
        <div className="w-full md:w-3/5">
          {/* Cold-open marker (small) */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-sm md:text-base tracking-widest text-[#EAE7D7]/60 mb-4 uppercase"
          >
            FADE IN:
          </motion.p>

          <motion.h1
            ref={titleRef}
            initial={{ y: 28, opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.2, ease: "circOut" }}
            className="font-black leading-tight text-[10.5vw] md:text-[7.6vw] lg:text-[6.4vw] tracking-tight text-[#FB3802] uppercase"
            style={{ lineHeight: 0.88 }}
          >
            Corey Mandell
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-6 max-w-xl text-lg md:text-xl text-[#EAE7D7]/80 leading-relaxed"
          >
            Screenwriter • Teacher • Story Architect — cinematic storytelling and practical craft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-8"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-[#FB3802] text-[#FB3802] font-semibold transition-shadow hover:shadow-[0_10px_40px_rgba(251,56,2,0.14)]"
            >
              Learn more
            </Link>
          </motion.div>
        </div>

        {/* Right column — optional visual (stacked image) */}
        <div className="w-full md:w-2/5 flex items-start justify-end">
          <div className="hidden md:block rounded-xl overflow-hidden shadow-2xl w-[34vw] max-w-sm">
            {/* <Image
              src="/corey-hero.jpg" // replace with actual image path
              alt="Corey Mandell"
              width={900}
              height={1200}
              className="object-cover w-full h-full"
              priority
            /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
