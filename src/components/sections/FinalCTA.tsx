"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { photo } from "@/lib/photos";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const slot = photo("hp-cta");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-12%", "12%"]);

  return (
    <section
      ref={ref}
      id="visit"
      className="relative overflow-hidden bg-ink px-6 py-16 md:px-14 md:py-[4.5rem]"
    >
      {/* Photograph, then the printed stripe pattern over it — the banner keeps
          the design's paper texture but gains a face. */}
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[12%] h-[124%]">
        <Image
          src={slot.src}
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: slot.position }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-ink/78" />
      <div className="absolute inset-0 opacity-55 mix-blend-multiply bg-[repeating-linear-gradient(135deg,#2a3646_0_9px,#232d3c_9px_18px)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-transparent to-ink/70" />

      <div className="relative mx-auto max-w-[56.25rem] text-center">
        <SplitHeading
          lines={["Their first school should feel", "like somewhere they belong."]}
          className="mb-[1.625rem] font-serif text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.14] font-light tracking-[-0.024em] text-cream"
        />

        <Reveal delay={0.15}>
          <p className="mx-auto mb-9 max-w-[52ch] font-sans text-[1.03rem] leading-[1.7] text-cream/72 md:text-[1.125rem]">
            Book a visit and see the school on an ordinary working day — that is when
            it tells you the most.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/admissions#visit" variant="gold" size="lg" magnetic>
              Book a Visit
            </Button>
            <Button href="/admissions#faqs" variant="ghost" size="lg" magnetic>
              Enquire About Admissions
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
