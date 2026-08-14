"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function OurSchool() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // A circle is the one shape where rotation reads as life rather than error.
  const rotate = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : -7, reduced ? 0 : 7]);

  return (
    <section id="our-school" className="bg-cream py-24 md:py-[6.875rem]">
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-[4.75rem]">
        <div ref={ref} className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <motion.div style={{ rotate }}>
            <RevealImage
              id="hp-2"
              parallax={5}
              className="aspect-square w-full rounded-full bg-putty"
              sizes="(max-width: 1024px) 80vw, 34vw"
            />
          </motion.div>

          {/* The handwritten "hello!" — overshoots, then settles */}
          <motion.div
            initial={reduced ? {} : { scale: 0, rotate: 22, opacity: 0 }}
            whileInView={{ scale: 1, rotate: -9, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ type: "spring", stiffness: 180, damping: 12, delay: 0.55 }}
            className="absolute -right-2 top-3 flex h-[5.125rem] w-[5.125rem] items-center justify-center rounded-full bg-green-wash font-hand text-[1.6rem] font-medium text-[#5c7a54]"
          >
            hello!
          </motion.div>
        </div>

        <div>
          <Reveal as="div" className="mb-[1.375rem] eyebrow text-[#75624d]">
            Our school
          </Reveal>

          <SplitHeading
            lines={["Every child arrives", "with their own story."]}
            className="mb-[1.625rem] font-serif text-[clamp(2.1rem,4.2vw,3.125rem)] leading-[1.12] font-light tracking-[-0.02em] text-ink"
          />

          <Reveal delay={0.1}>
            <p className="mb-5 max-w-[60ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem]">
              At Canvas International Pre-School, we believe childhood should never
              be reduced to worksheets and routines. Young children learn by moving,
              questioning, making, talking, playing and discovering.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mb-[2.125rem] max-w-[60ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem]">
              Our role is to create the space, guidance and encouragement that allows
              each child to grow in confidence while developing the personal, social,
              emotional, physical and communication skills that form the foundations
              for later learning.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <blockquote className="relative mb-[2.125rem] py-1 pl-6">
              <motion.span
                initial={reduced ? {} : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                className="absolute top-0 left-0 h-full w-[3px] origin-top bg-gold"
              />
              <p className="max-w-[34ch] font-serif text-[1.35rem] leading-[1.45] font-light italic text-ink md:text-[1.625rem]">
                Canvas began with a simple idea: every child starts with a canvas of
                their own.
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.28}>
            <ArrowLink href="/about">Discover Our Philosophy</ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
