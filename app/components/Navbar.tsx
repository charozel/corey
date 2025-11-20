"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Script Consultation", href: "/consultation" },
  { label: "Workshop", href: "/workshop" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR WRAPPER */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-[999] backdrop-blur-xl bg-black/40 border-b border-white/10"
      >
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          {/* LOGO */}
          <Link href="/" className="text-xl font-semibold tracking-wide text-white">
            Corey Mandell
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm tracking-wide text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}

            {/* CTA BUTTON */}
            <Link
              href="/become-a-screenwriter"
              className="px-4 py-2 border border-white/20 rounded-full text-sm text-white hover:bg-white hover:text-black transition-all"
            >
              Become a Screenwriter
            </Link>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button onClick={() => setOpen(true)} className="md:hidden text-white">
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      {/* FULLSCREEN MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-2xl flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button onClick={() => setOpen(false)} className="text-white">
                <X size={32} />
              </button>
            </div>

            <motion.nav
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-8 mt-10"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  onClick={() => setOpen(false)}
                  href={item.href}
                  className="text-2xl text-white/90 tracking-wide hover:text-white transition"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                onClick={() => setOpen(false)}
                href="/become-a-screenwriter"
                className="px-6 py-3 border border-white/20 rounded-full text-white text-lg hover:bg-white hover:text-black transition-all"
              >
                Become a Screenwriter
              </Link>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
