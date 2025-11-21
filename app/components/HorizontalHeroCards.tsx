"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Script Consultation",
    description:
      "Private one-on-one professional script development with Corey Mandell.",
    cta: "Book Consultation",
  },
  {
    title: "Workshops",
    description:
      "Intensive live and online workshops. Learn professional craft and structure.",
    cta: "Explore Workshops",
  },
  {
    title: "Become a Screenwriter",
    description:
      "The complete professional training path for modern working writers.",
    cta: "Start Training",
  },
];

export default function HorizontalHeroCards() {
  return (
    <div className="w-full overflow-hidden">
      {/* Curtain Animation Wrapper */}
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{
          clipPath: "inset(0 0 0% 0)",
          transition: { duration: 1.3, ease: "easeOut" },
        }}
        viewport={{ once: true, margin: "-20%" }}
        className="w-full"
      >
        <div className="flex justify-center gap-10 w-full px-6">

          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.18, duration: 0.7 }}
              viewport={{ once: true }}
              className="
                w-[30%]
                max-w-[420px]
                h-[200px]
                rounded-2xl
                p-6
                flex flex-col justify-between
             
                border border-[#EAE7D7]/15
                backdrop-blur-xl
                hover:bg-[#161151]/55
                transition-all
              "
            >
              <h3 className="text-xl font-semibold text-[#EAE7D7]">
                {card.title}
              </h3>

              <p className="text-sm text-[#EAE7D7]/70 leading-relaxed">
                {card.description}
              </p>

              <button className="text-sm text-[#FB3802] font-semibold mt-3 hover:underline">
                {card.cta} →
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
