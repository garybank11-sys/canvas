"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/Button";
import type { PhotoId } from "@/lib/photos";

const STEPS: {
  n: string;
  title: string;
  body: string;
  photo: PhotoId;
  rule: string;
  ink: string;
}[] = [
  {
    n: "01",
    title: "Arrive & settle",
    body: "Warm welcomes and familiar routines help children transition into their day.",
    photo: "hp-9",
    rule: "bg-peach",
    ink: "text-plum",
  },
  {
    n: "02",
    title: "Explore & discover",
    body: "Hands-on activities encourage curiosity and independent thinking.",
    photo: "hp-10",
    rule: "bg-gold",
    ink: "text-gold-deep",
  },
  {
    n: "03",
    title: "Talk, read & listen",
    body: "Stories, phonics and conversation build early communication.",
    photo: "hp-11",
    rule: "bg-green",
    ink: "text-[#26705f]",
  },
  {
    n: "04",
    title: "Move & play",
    body: "Physical experiences develop coordination, confidence and friendships.",
    photo: "hp-12",
    rule: "bg-blue",
    ink: "text-[#2c5686]",
  },
  {
    n: "05",
    title: "Create & express",
    body: "Art, music, imagination and play give children different ways to express themselves.",
    photo: "hp-13",
    rule: "bg-peach",
    ink: "text-plum",
  },
  {
    n: "06",
    title: "Reflect & connect",
    body: "Children finish their day having explored, shared and discovered something new.",
    photo: "hp-14",
    rule: "bg-gold",
    ink: "text-gold-deep",
  },
];

function Step({ step, i }: { step: (typeof STEPS)[number]; i: number }) {
  return (
    <article className="w-[16.75rem] flex-none">
      <span className={`block h-0.5 w-full ${step.rule}`} />
      <div className="pt-[1.625rem]">
        <div className={`mb-3.5 font-mono text-[0.8rem] leading-none ${step.ink}`}>
          {step.n}
        </div>
        <h3 className="mb-2.5 font-serif text-[1.5rem] leading-[1.15] text-ink">
          {step.title}
        </h3>
        <p className="mb-[1.125rem] font-sans text-[0.94rem] leading-[1.65] text-muted">
          {step.body}
        </p>
        <RevealImage
          id={step.photo}
          parallax={5}
          delay={i * 0.05}
          className="aspect-5/4 w-full rounded-xl bg-putty"
          sizes="17rem"
        />
      </div>
    </article>
  );
}

/**
 * "A day at Canvas" — the day is a sequence, so it moves sideways.
 *
 * On large screens the section pins and the rail is driven by vertical
 * scroll, which turns six cards into a single continuous gesture. Below that
 * (and whenever reduced motion is requested) it degrades to the plain
 * swipeable rail the design specifies, with no pinning and no height hack.
 */
export default function DayAtCanvas() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  // Decide whether to pin. Media queries only — this runs before the pinned
  // branch exists, so it must not try to measure the rail.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const decide = () => setPinned(wide.matches && !reduced.matches);

    decide();
    wide.addEventListener("change", decide);
    reduced.addEventListener("change", decide);
    return () => {
      wide.removeEventListener("change", decide);
      reduced.removeEventListener("change", decide);
    };
  }, []);

  // Measure the rail *after* the pinned branch has mounted, so track.current
  // is live. Keyed on `pinned` — measuring in the effect above always read a
  // null ref on first run, left distance at 0, and pinned the section with no
  // scroll length: the rail never moved and the last two cards stayed clipped
  // behind overflow-hidden with no way to reach them.
  useEffect(() => {
    if (!pinned) {
      setDistance(0);
      return;
    }

    const rail = track.current;
    if (!rail) return;

    const measure = () => {
      // How far the rail has to travel for its last card to reach the
      // right edge, plus the section's own gutter.
      const overflow = rail.scrollWidth - window.innerWidth;
      setDistance(Math.max(0, overflow + 56));
    };

    measure();
    window.addEventListener("resize", measure);
    // Web fonts and the card images settle after first paint and change the
    // rail's width, so re-measure whenever it actually resizes.
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
  });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  const header = (
    <div className="shell mb-[2.875rem]">
      <Reveal as="div" className="mb-5 eyebrow text-[#667080]">
        A day at Canvas
      </Reveal>
      <div className="flex flex-wrap items-end gap-8">
        <SplitHeading
          lines={["A little glimpse into a big day."]}
          className="flex-1 basis-[28rem] font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
        />
        <Reveal delay={0.12} className="flex-1 basis-[20rem]">
          <p className="max-w-[44ch] font-sans text-[1.06rem] leading-[1.68] text-body">
            A rhythm rather than a timetable. Exact times vary by programme and will
            be confirmed by the school.
          </p>
        </Reveal>
      </div>
    </div>
  );

  const footer = (
    <div className="shell pt-6">
      <ArrowLink href="/life-at-canvas/a-day-at-canvas">See A Day at Canvas</ArrowLink>
    </div>
  );

  if (!pinned) {
    return (
      <section id="life" className="overflow-hidden bg-cream py-14 md:py-[4.5rem]">
        {/* Keep the scroll target mounted in this branch too, so useScroll
            always has a live ref and never warns about a missing one. */}
        <div ref={section} className="relative">
          {header}
          <div className="no-scrollbar flex gap-5 overflow-x-auto px-6 pb-5 md:px-14">
            {STEPS.map((s, i) => (
              <Step key={s.n} step={s} i={i} />
            ))}
          </div>
          {footer}
        </div>
      </section>
    );
  }

  return (
    <section id="life" className="bg-cream">
      <div
        ref={section}
        className="relative"
        // Extra scroll length equal to the horizontal travel, so the rail
        // finishes exactly as the pin releases.
        style={{ height: `calc(100vh + ${distance}px)` }}
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-16">
          {header}
          <motion.div ref={track} style={{ x }} className="flex gap-5 pl-14 will-change-transform">
            {STEPS.map((s, i) => (
              <Step key={s.n} step={s} i={i} />
            ))}
            <div className="w-14 flex-none" aria-hidden />
          </motion.div>

          <div className="shell mt-9 flex items-center gap-6">
            <ArrowLink href="/life-at-canvas/a-day-at-canvas">See A Day at Canvas</ArrowLink>
            <div className="relative h-px flex-1 bg-line-tan">
              <motion.div
                style={{ scaleX: smooth }}
                className="absolute inset-0 origin-left bg-plum"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
