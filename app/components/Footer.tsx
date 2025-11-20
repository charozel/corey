"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ y: 200, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-full bg-black text-white pt-24 pb-12 border-t border-white/10"
    >
      {/* Giant Background Name */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="text-[16vw] md:text-[10vw] font-black opacity-[0.03] tracking-tight select-none">
          COREY MANDELL
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Newsletter */}
        <div className="mb-20 max-w-xl">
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

          <p className="text-white/40 mt-4 md:mt-0">
            © {year} Corey Mandell. All Rights Reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
