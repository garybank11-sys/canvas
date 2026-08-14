"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/** The school's five existing testimonials, unedited. */
const VOICES = [
  {
    quote:
      "Enrolling my child at Canvas International School was the best decision we've made. The nurturing environment and dedicated staff have helped my child grow in confidence and skills.",
    name: "Neha Sinha",
  },
  {
    quote:
      "My daughter enjoys going to school every day, and we've seen remarkable improvement in her academics and social skills.",
    name: "Smriti Prasad",
  },
  {
    quote:
      "Canvas International School has exceeded our expectations in every way. The teachers are incredibly supportive.",
    name: "Aashutosh Kumar",
  },
  {
    quote:
      "We are so grateful for the caring and professional staff. Our child feels happy and safe, and we couldn't ask for more.",
    name: "Priti Sinha",
  },
  {
    quote:
      "The engaging curriculum and the emphasis on values have made a huge difference in our child's life.",
    name: "Ravi Kumar",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();

  const go = (step: number) => {
    setDirection(step);
    setIndex((i) => (i + step + VOICES.length) % VOICES.length);
  };

  const active = VOICES[index];
  // The row below always holds whichever voices aren't currently featured,
  // so nothing is ever shown twice.
  const others = VOICES.filter((_, i) => i !== index);

  return (
    <section className="bg-blue py-24 md:py-[6.5rem]">
      <div className="shell">
        <Reveal as="div" className="mb-5 eyebrow text-blue-mid">
          Parent voices
        </Reveal>

        <SplitHeading
          lines={["What families tell us."]}
          className="mb-11 max-w-[20ch] font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-light tracking-[-0.02em] text-blue-ink"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal className="flex">
            <div className="flex w-full flex-col rounded-[1.125rem] bg-cream p-8 md:p-11 lg:px-12">
              <div className="relative flex-1">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={index}
                    custom={direction}
                    initial={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: 18, filter: "blur(5px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={
                      reduced ? { opacity: 0 } : { opacity: 0, y: -14, filter: "blur(5px)" }
                    }
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <p className="mb-7 max-w-[34ch] font-serif text-[1.35rem] leading-[1.42] font-light tracking-[-0.01em] text-ink md:text-[1.875rem]">
                      “{active.quote}”
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3.5">
                <span className="flex h-[2.625rem] w-[2.625rem] flex-none items-center justify-center rounded-full bg-sand font-serif text-[1.06rem] text-plum">
                  {active.name.charAt(0)}
                </span>
                <div>
                  <div className="font-sans text-[0.97rem] leading-[1.2] font-medium text-ink">
                    {active.name}
                  </div>
                  <div className="font-sans text-[0.81rem] leading-[1.4] text-muted">
                    Canvas parent
                  </div>
                </div>

                <div className="ml-auto flex items-center gap-2">
                  <div className="mr-2 hidden gap-1.5 sm:flex" aria-hidden>
                    {VOICES.map((_, i) => (
                      <span
                        key={i}
                        className={`block h-1.5 w-1.5 rounded-full transition-colors duration-400 ${
                          i === index ? "bg-blue-ink" : "bg-blue-ink/30"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous testimonial"
                    className="flex h-[2.375rem] w-[2.375rem] items-center justify-center rounded-full border border-[#ded2bd] text-muted transition-colors duration-300 hover:border-plum hover:text-plum"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next testimonial"
                    className="flex h-[2.375rem] w-[2.375rem] items-center justify-center rounded-full bg-plum text-cream transition-colors duration-300 hover:bg-plum-deep"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <RevealImage
              id="hp-21"
              parallax={7}
              className="h-full min-h-[16rem] w-full rounded-[1.125rem] bg-blue-deep"
              sizes="(max-width: 1024px) 92vw, 30vw"
            />
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {others.map((v) => (
              <motion.blockquote
                key={v.name}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="rounded-xl bg-cream/55 px-6 py-[1.375rem]"
              >
                <p className="mb-3.5 font-sans text-[0.94rem] leading-[1.62] text-[#22394b]">
                  “{v.quote}”
                </p>
                <footer className="font-sans text-[0.845rem] leading-none font-medium text-blue-ink">
                  {v.name}
                </footer>
              </motion.blockquote>
            ))}
          </AnimatePresence>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-[1.375rem] font-sans text-[0.845rem] leading-[1.6] text-blue-mid">
            All five quotes are the school&apos;s existing testimonials, unedited.
            Child stage and photographs to be added only where a family gives
            permission.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
