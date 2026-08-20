"use client";

import { motion } from "framer-motion";

const PRINCIPLES = [
  {
    title: "Every child is unique",
    body: "Learning begins with the individual child.",
  },
  {
    title: "Learning through experience",
    body: "Children explore through meaningful activity and play.",
  },
  {
    title: "Personal, social & emotional growth",
    body: "Confidence and relationships matter alongside learning.",
  },
  {
    title: "Safe & supportive",
    body: "Children are nurtured in a caring school environment.",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Principles() {
  return (
    <section className="bg-plum py-10">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[2.375rem]">
        {PRINCIPLES.map((item, i) => (
          <div key={item.title}>
            {/* The rule draws itself before the words arrive — the section
                assembles rather than appears. */}
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.85, delay: i * 0.1, ease: EASE }}
              className="block h-0.5 origin-left bg-gold"
            />
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, delay: 0.18 + i * 0.1, ease: EASE }}
              className="pt-5"
            >
              {/* h2, not h3: this strip carries no section heading of its
                  own, so an h3 here skipped a level straight from the hero h1. */}
              <h2 className="mb-2.5 font-serif text-[1.31rem] leading-[1.25] text-cream">
                {item.title}
              </h2>
              <p className="font-sans text-[0.9rem] leading-[1.6] text-cream/72">
                {item.body}
              </p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
