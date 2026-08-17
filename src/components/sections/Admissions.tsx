"use client";

import { motion } from "framer-motion";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import Zigzag from "@/components/ui/Zigzag";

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

/**
 * The yellow admissions band from the brand comp: zigzag top edge, dark copy
 * on brand yellow, and the four steps as white cards with magenta numerals.
 */
export default function Admissions() {
  return (
    <section id="admissions" className="relative bg-gold px-6 pt-20 pb-24 md:px-14 md:pt-[5.75rem] md:pb-[6.5rem]">
      {/* Teeth biting up into the section above */}
      <div aria-hidden className="pointer-events-none absolute right-0 bottom-full left-0 text-gold">
        <Zigzag flip />
      </div>

      <div className="mx-auto grid w-full max-w-[77.5rem] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[3.75rem]">
        <div>
          <Reveal as="div" className="mb-[1.375rem] eyebrow text-gold-deep">
            Admissions
          </Reveal>
          <SplitHeading
            lines={[
              "Choosing a preschool",
              "is a big decision.",
              "Visiting us makes it easier.",
            ]}
            className="mb-6 max-w-[22ch] font-serif text-[clamp(2.05rem,4.3vw,3.125rem)] leading-[1.1] font-light tracking-[-0.022em] text-ink"
          />
          <Reveal delay={0.12}>
            <p className="mb-[1.125rem] max-w-[52ch] font-sans text-[1.03rem] leading-[1.72] text-ink-soft md:text-[1.125rem]">
              Come and experience Canvas for yourself. Meet our team, explore the
              learning environment and see how children spend their day.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mb-[1.875rem] max-w-[52ch] font-sans text-[1rem] leading-[1.7] text-gold-deep">
              Tours run regularly throughout the year and are led by our principal,
              Mrs Khushboo Gupta. Applications are accepted without reference to a
              child&apos;s ability or aptitude.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="flex flex-wrap gap-3">
              <Button href="/admissions#visit" variant="primary" size="lg" magnetic>
                Book a School Visit
              </Button>
              <Button href="/contact" variant="white" size="lg" magnetic>
                Ask an Admissions Question
              </Button>
            </div>
          </Reveal>
        </div>

        {/* The four steps as white cards, magenta numerals — per the comp */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.75, delay: i * 0.09, ease: EASE }}
              className="rounded-xl bg-cream px-6 py-6 shadow-[0_14px_30px_-24px_rgba(38,49,61,0.5)]"
            >
              <div className="mb-3 font-mono text-[0.81rem] leading-none font-medium text-plum">
                {s.n}
              </div>
              <h3 className="mb-2 font-serif text-[1.375rem] leading-[1.15] text-ink">
                {s.title}
              </h3>
              <p className="m-0 font-sans text-[0.9rem] leading-[1.62] text-muted">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
