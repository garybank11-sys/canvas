"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/ui/Button";
import RevealImage from "@/components/motion/RevealImage";
import WatercolourField from "@/components/motion/WatercolourField";
import { SplitWords } from "@/components/motion/SplitHeading";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The copy leaves a little faster than the page scrolls and dims out —
  // a shallow depth cue, not a full parallax stunt.
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "22%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, reduced ? 1 : 0.18]);
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-9%"]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden bg-cream pt-[8.5rem] pb-20 md:pt-[10.5rem] md:pb-[5.5rem]"
    >
      {/* The pale disc from the source artwork, kept as the anchor the
          shader field blooms around. */}
      <div className="pointer-events-none absolute -top-[8.75rem] -right-[7.5rem] h-[32.5rem] w-[32.5rem] rounded-full bg-gold-wash" />
      <WatercolourField className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-[3.75rem]">
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-6 flex items-center gap-2.5 eyebrow text-[#75624d]"
          >
            <motion.span
              initial={reduced ? {} : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
              className="block h-px w-[1.375rem] origin-left bg-rust"
            />
            Chopasni Housing Board · Jodhpur
          </motion.div>

          <h1 className="mb-6 font-serif text-[clamp(2.6rem,calc(8.75vw_-_50px),4.75rem)] leading-[1.03] font-light tracking-[-0.025em] text-ink">
            <SplitWords delay={0.12}>A joyful beginning</SplitWords>
            <br />
            <SplitWords delay={0.28}>for</SplitWords>{" "}
            <span className="relative inline-block">
              <SplitWords delay={0.36}>curious</SplitWords>
              {/* The hand-drawn keeper stroke, drawn on rather than faded in */}
              <svg
                viewBox="0 0 300 22"
                preserveAspectRatio="none"
                aria-hidden
                className="pointer-events-none absolute -right-1 -bottom-0.5 -left-1 h-4 w-[calc(100%_+_8px)] overflow-visible"
              >
                <motion.path
                  d="M4 14 C 70 4, 150 20, 296 8"
                  fill="none"
                  stroke="#f6ce6e"
                  strokeWidth={9}
                  strokeLinecap="round"
                  initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.25, delay: 0.75, ease: EASE }}
                />
              </svg>
            </span>{" "}
            <span className="relative z-1">
              <SplitWords delay={0.46}>little minds.</SplitWords>
            </span>
          </h1>

          <motion.p
            initial={reduced ? {} : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
            className="mb-[2.125rem] max-w-[32.5rem] font-sans text-[1.09rem] leading-[1.68] text-body md:text-[1.19rem]"
          >
            Canvas International Pre-School CHB Jodhpur creates a warm, supportive
            environment where children can explore, express themselves, build
            confidence and discover the joy of learning.
          </motion.p>

          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.74, ease: EASE }}
            className="mb-[2.125rem] flex flex-wrap gap-3"
          >
            <Button href="/admissions#visit" variant="primary" size="lg" magnetic className="w-full sm:w-auto">
              Book a School Visit
            </Button>
            <Button href="#learning" variant="secondary" size="lg" magnetic className="w-full sm:w-auto">
              Explore How We Learn
            </Button>
          </motion.div>

          <motion.p
            initial={reduced ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.88, ease: EASE }}
            className="font-sans text-[0.845rem] leading-[1.6] text-muted"
          >
            Tours for prospective parents run throughout the year, led by our principal.
          </motion.p>
        </motion.div>

        <motion.div style={{ y: artY }} className="relative">
          <RevealImage
            id="hp-1"
            priority
            parallax={6}
            delay={0.25}
            className="aspect-[4/5] w-full rounded-t-[14.4rem] rounded-b-[1.4rem] bg-putty"
            sizes="(max-width: 1024px) 92vw, 44vw"
          />

          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 1.05, ease: EASE }}
            className="absolute bottom-[3.25rem] -left-3 rounded-xl border border-[#eee0c9] bg-cream px-5 py-4 shadow-[0_14px_30px_-18px_rgba(58,27,40,0.35)] md:-left-[2.125rem]"
          >
            <div className="mb-[7px] eyebrow text-[#75624d]">Principal</div>
            <div className="font-serif text-[1.06rem] leading-tight text-ink">
              Khushboo Gupta
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue — fades out the moment the visitor takes the hint */}
      <motion.div
        aria-hidden
        style={{ opacity: cueOpacity }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="font-sans text-[0.6rem] tracking-[0.22em] text-muted uppercase">
          Scroll
        </span>
        <span className="relative block h-9 w-px overflow-hidden bg-line-tan">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 block h-1/2 bg-plum"
          />
        </span>
      </motion.div>
    </section>
  );
}
