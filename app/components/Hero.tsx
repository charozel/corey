"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import HorizontalHeroCards from "./HorizontalHeroCards";

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full min-h-screen px-6 flex flex-col justify-center text-[#EAE7D7]">
        
        <div className="max-w-6xl w-full mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm tracking-widest text-[#EAE7D7]/60 uppercase"
          >
            FADE IN:
          </motion.p>

          <motion.h1
            initial={{ y: 30, opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: "circOut" }}
            className="font-black text-[12vw] md:text-[7vw] text-[#FB3802] leading-[0.9]"
          >
            Corey Mandell
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl max-w-2xl text-[#EAE7D7]/80 "
          >
            Screenwriter • Teacher • Story Architect — cinematic storytelling and practical craft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-[#FB3802] text-[#FB3802] font-semibold hover:shadow-[0_10px_40px_rgba(251,56,2,0.14)]"
            >
              Learn more
            </Link>
          </motion.div>
        </div>
      </section>

      {/* HORIZONTAL CARDS */}
      <section className="w-full py-24">
        <HorizontalHeroCards />
      </section>
    </>
  );
}
