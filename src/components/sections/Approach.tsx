"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

const STRANDS = [
  {
    key: "personal",
    label: "Personal",
    body: "Confidence, independence and a growing sense of self.",
    dot: "bg-peach",
    fill: "rgba(255,142,196,0.62)",
    ink: "text-[#8c0049]",
    /* corner placement + the direction it drifts in from */
    pos: "left-[6%] top-[5%]",
    from: { x: -48, y: -48 },
    align: "items-start justify-start",
  },
  {
    key: "social",
    label: "Social",
    body: "Friendships, cooperation, communication and belonging.",
    dot: "bg-gold",
    fill: "rgba(255,229,0,0.66)",
    ink: "text-[#7a6400]",
    pos: "right-[5%] top-[5%]",
    from: { x: 48, y: -48 },
    align: "items-start justify-end",
  },
  {
    key: "emotional",
    label: "Emotional",
    body: "Recognising feelings, expressing emotions and developing self-regulation.",
    dot: "bg-green",
    fill: "rgba(127,209,196,0.62)",
    ink: "text-[#10403a]",
    pos: "left-[6%] bottom-[5%]",
    from: { x: -48, y: 48 },
    align: "items-end justify-start",
  },
  {
    key: "development",
    label: "Development",
    body: "Bringing together physical, communication, language and wider developmental experiences.",
    dot: "bg-blue",
    fill: "rgba(143,183,232,0.62)",
    ink: "text-[#2c5686]",
    pos: "right-[5%] bottom-[5%]",
    from: { x: 48, y: 48 },
    align: "items-end justify-end",
  },
] as const;

export default function Approach() {
  const [active, setActive] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="approach" className="overflow-hidden bg-cream py-14 md:py-[4.5rem]">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-[4.375rem]">
        <div>
          <Reveal as="div" className="mb-[1.375rem] eyebrow text-[#667080]">
            Our approach
          </Reveal>

          <SplitHeading
            lines={["Growing the whole child."]}
            className="mb-6 font-serif text-[clamp(2.1rem,4.4vw,3.25rem)] leading-[1.1] font-light tracking-[-0.022em] text-ink"
          />

          <Reveal delay={0.1}>
            <p className="mb-10 max-w-[52ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem]">
              Canvas&apos;s approach places Personal, Social and Emotional Development
              at the heart of children&apos;s early experiences. It sits alongside —
              never behind — physical development, communication and language.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mb-[2.125rem] grid gap-0.5 overflow-hidden rounded-xl border border-line bg-line">
              {STRANDS.map((s) => (
                <div
                  key={s.key}
                  onMouseEnter={() => setActive(s.key)}
                  onMouseLeave={() => setActive(null)}
                  className="flex items-baseline gap-[1.125rem] bg-cream px-[1.375rem] py-5 transition-colors duration-300 hover:bg-sand"
                >
                  <motion.span
                    animate={active === s.key && !reduced ? { scale: 1.55 } : { scale: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={`h-[11px] w-[11px] flex-none rounded-full ${s.dot}`}
                  />
                  <div>
                    <h3 className="mb-1.5 font-sans text-[1.0625rem] leading-[1.2] font-medium text-ink">
                      {s.label}
                    </h3>
                    <p className="font-sans text-[0.9rem] leading-[1.6] text-muted">
                      {s.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ArrowLink href="/approach">Explore Our Approach</ArrowLink>
          </Reveal>
        </div>

        {/* The venn assembles itself: four strands drift in from the corners
            and settle into overlap, then the whole child appears in the middle. */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[30rem] items-center justify-center lg:max-w-none">
          {STRANDS.map((s, i) => (
            <motion.div
              key={s.key}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.72, ...s.from }}
              whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.15, delay: 0.1 + i * 0.11, ease: EASE }}
              className={`absolute h-[56%] w-[56%] rounded-full ${s.pos} flex p-[1.625rem] ${s.align}`}
              style={{ background: s.fill, mixBlendMode: "multiply" }}
            >
              <motion.span
                animate={
                  active === s.key && !reduced
                    ? { scale: 1.08, opacity: 1 }
                    : { scale: 1, opacity: 0.92 }
                }
                transition={{ duration: 0.4, ease: EASE }}
                className={`origin-center font-sans text-[0.8rem] font-medium tracking-[0.1em] uppercase ${s.ink}`}
              >
                {s.label}
              </motion.span>
            </motion.div>
          ))}

          <motion.div
            initial={reduced ? {} : { scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ type: "spring", stiffness: 130, damping: 15, delay: 0.72 }}
            className="relative z-2 flex h-[31%] w-[31%] items-center justify-center rounded-full bg-plum p-3.5 text-center"
          >
            <span className="font-serif text-[1.05rem] leading-[1.15] text-gold-soft md:text-[1.31rem]">
              The whole child
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
