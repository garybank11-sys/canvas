"use client";

import { motion } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Every tile below is an experience Canvas already runs. No invented extras. */
function Tile({
  children,
  className,
  index,
}: {
  children: React.ReactNode;
  className?: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.85, delay: index * 0.07, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Everywhere() {
  return (
    <section className="bg-ink py-24 md:py-[6.5rem]">
      <div className="shell">
        <div className="mb-11 flex flex-wrap items-end gap-8">
          <SplitHeading
            lines={["Learning happens everywhere."]}
            className="flex-1 basis-[28rem] font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-light tracking-[-0.02em] text-cream"
          />
          <Reveal delay={0.12} className="flex-1 basis-[20rem]">
            <p className="max-w-[46ch] font-sans text-[1.06rem] leading-[1.68] text-cream/66">
              The experiences below are the ones Canvas CHB Jodhpur already runs. No
              invented extras.
            </p>
          </Reveal>
        </div>

        <div className="grid auto-rows-[9.5rem] grid-cols-2 gap-4 md:auto-rows-[11.875rem] md:grid-cols-4">
          <Tile
            index={0}
            className="relative col-span-2 row-span-2 flex flex-col justify-end overflow-hidden rounded-2xl bg-putty p-6 md:p-[1.875rem]"
          >
            <RevealImage
              id="hp-7"
              parallax={8}
              fill
              sizes="(max-width: 768px) 92vw, 46vw"
            />
            <div className="pointer-events-none relative z-1 self-start rounded-[0.625rem] bg-[rgba(38,13,22,0.82)] px-5 py-[1.125rem] backdrop-blur-[2px]">
              <h3 className="mb-2.5 font-serif text-[1.4rem] leading-[1.15] text-cream md:text-[1.875rem]">
                Phonics
              </h3>
              <p className="max-w-[38ch] font-sans text-[0.9rem] leading-[1.65] text-cream/88 md:text-[0.97rem]">
                Building early awareness of sounds, words and language.
              </p>
            </div>
          </Tile>

          <Tile
            index={1}
            className="col-span-2 flex flex-col justify-end rounded-2xl bg-gold p-[1.625rem] md:p-7"
          >
            <h3 className="mb-2 font-serif text-[1.2rem] leading-[1.15] text-ink md:text-[1.5rem]">
              Gross &amp; fine motor development
            </h3>
            <p className="font-sans text-[0.85rem] leading-[1.6] text-gold-deep md:text-[0.9rem]">
              Experiences that support coordination, movement and controlled physical
              skills.
            </p>
          </Tile>

          <Tile
            index={2}
            className="flex flex-col justify-end rounded-2xl bg-green p-[1.375rem] md:p-[1.625rem]"
          >
            <h3 className="mb-2 font-serif text-[1.1rem] leading-[1.15] text-green-ink md:text-[1.375rem]">
              Sport &amp; movement
            </h3>
            <p className="font-sans text-[0.8rem] leading-[1.55] text-green-ink md:text-[0.875rem]">
              Active participation, teamwork and physical confidence.
            </p>
          </Tile>

          <Tile index={3} className="relative overflow-hidden rounded-2xl bg-putty">
            <RevealImage
              id="hp-8"
              parallax={9}
              fill
              sizes="(max-width: 768px) 46vw, 23vw"
            />
          </Tile>

          <Tile
            index={4}
            className="col-span-2 flex flex-col justify-end rounded-2xl bg-peach p-[1.625rem] md:p-7"
          >
            <h3 className="mb-2 font-serif text-[1.2rem] leading-[1.15] text-peach-deep md:text-[1.5rem]">
              Field trips
            </h3>
            <p className="font-sans text-[0.85rem] leading-[1.6] text-peach-ink md:text-[0.9rem]">
              Annual trips that help children experience, question and understand the
              world beyond the classroom.
            </p>
          </Tile>

          <Tile
            index={5}
            className="flex flex-col justify-end rounded-2xl border border-cream/14 bg-plum-mid p-[1.375rem] md:p-[1.625rem]"
          >
            <h3 className="mb-2 font-serif text-[1.1rem] leading-[1.15] text-cream md:text-[1.375rem]">
              Summer experiences
            </h3>
            <p className="font-sans text-[0.8rem] leading-[1.55] text-cream/68 md:text-[0.875rem]">
              Summer camps across areas such as art, music and sport.
            </p>
          </Tile>

          <Tile
            index={6}
            className="flex flex-col justify-end rounded-2xl bg-blue p-[1.375rem] md:p-[1.625rem]"
          >
            <h3 className="mb-2 font-serif text-[1.1rem] leading-[1.15] text-blue-dark md:text-[1.375rem]">
              Transport
            </h3>
            <p className="font-sans text-[0.8rem] leading-[1.55] text-blue-mid md:text-[0.875rem]">
              Van and auto arrangements are available. Routes to be confirmed by the
              school.
            </p>
          </Tile>
        </div>
      </div>
    </section>
  );
}
