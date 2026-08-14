"use client";

import { motion } from "framer-motion";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

const STEPS = [
  { n: "01", title: "Explore", body: "Learn about Canvas and our approach." },
  { n: "02", title: "Visit", body: "Arrange a school visit with the principal." },
  { n: "03", title: "Talk", body: "Discuss your child and ask questions." },
  {
    n: "04",
    title: "Apply",
    body: "Proceed with the admission process if Canvas feels right for your family.",
  },
];

export default function Admissions() {
  return (
    <section id="admissions" className="bg-plum py-24 md:py-[6.875rem]">
      <div className="shell">
        <div className="mb-14 grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[3.75rem]">
          <div>
            <Reveal as="div" className="mb-[1.375rem] eyebrow text-gold">
              Admissions
            </Reveal>
            <SplitHeading
              lines={[
                "Choosing a preschool",
                "is a big decision.",
                "Visiting us makes it easier.",
              ]}
              className="max-w-[22ch] font-serif text-[clamp(2.05rem,4.3vw,3.125rem)] leading-[1.1] font-light tracking-[-0.022em] text-cream"
            />
          </div>

          <div>
            <Reveal delay={0.12}>
              <p className="mb-[1.125rem] max-w-[52ch] font-sans text-[1.03rem] leading-[1.72] text-cream/82 md:text-[1.125rem]">
                Come and experience Canvas for yourself. Meet our team, explore the
                learning environment and see how children spend their day.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mb-[1.875rem] max-w-[52ch] font-sans text-[1rem] leading-[1.7] text-cream/60">
                Tours run regularly throughout the year and are led by our principal,
                Mrs Khushboo Gupta. Applications are accepted without reference to a
                child&apos;s ability or aptitude.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="flex flex-wrap gap-3">
                <Button href="/admissions#visit" variant="gold" size="lg" magnetic>
                  Book a School Visit
                </Button>
                <Button href="/contact" variant="ghost" size="lg" magnetic>
                  Ask an Admissions Question
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Four steps sharing hairline gaps — each panel wipes in from the left
            so the sequence reads as a path rather than four boxes. */}
        <div className="grid gap-px overflow-hidden rounded-[0.875rem] bg-cream/18 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.11, ease: EASE }}
              className="group bg-plum px-[1.875rem] py-8 transition-colors duration-400 hover:bg-plum-deep"
            >
              <div className="mb-[1.125rem] font-mono text-[0.94rem] leading-none text-gold">
                {s.n}
              </div>
              <h3 className="mb-2.5 font-serif text-[1.5rem] leading-[1.15] text-cream">
                {s.title}
              </h3>
              <p className="font-sans text-[0.9rem] leading-[1.62] text-cream/68">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
