"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ y: 200, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-full bg-black text-white pt-16 pb-20 border-t border-white/10 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 z-10">
        {/* Newsletter */}
        <div className="mb-16 max-w-xl">
          <h3 className="text-xl tracking-wide mb-4">Newsletter</h3>
          <p className="text-white/60 mb-6 text-sm">
            Insights, tools, scripts, workshops & exclusive writing resources.
          </p>

          <form className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent border-0 border-b border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/60 py-3"
            />
            <button
              type="submit"
              className="w-fit px-6 py-2 border border-white/20 rounded-full text-sm hover:bg-white hover:text-black transition-all"
            >
              Join Newsletter
            </button>
          </form>
        </div>

        {/* Footer links */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 text-sm">
          <div className="flex flex-col gap-3 text-white/70">
            <Link href="/consultation">Script Consultation</Link>
            <Link href="/workshop">Workshops</Link>
            <Link href="/resources">Resources</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <p className="text-white/40">
            © {year} Corey Mandell. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Giant Faded Background Name — NOW BEHIND, NOT ADDING HEIGHT */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 flex items-end justify-center pointer-events-none z-0"
      >
        <p
          className="text-[20vw] md:text-[12vw] font-black uppercase tracking-tight select-none leading-none"
          style={{
            background: "linear-gradient(to top, rgba(255,255,255,0.08), rgba(255,255,255,0))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          COREY MANDELL
        </p>
      </motion.div>
    </motion.footer>
  );
}
