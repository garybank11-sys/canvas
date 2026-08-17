"use client";

import { motion, useReducedMotion } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

export default function Principal() {
  const reduced = useReducedMotion();

  return (
    <section id="principal" className="bg-sand py-24 md:py-[6.25rem]">
      <div className="mx-auto grid w-full max-w-[71.25rem] items-center gap-12 px-6 md:px-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div className="mx-auto w-full max-w-[22rem] lg:max-w-none">
          <RevealImage
            id="hp-15"
            parallax={6}
            className="aspect-3/4 w-full rounded-2xl bg-putty"
            sizes="(max-width: 1024px) 70vw, 26vw"
          />
        </div>

        <div>
          <Reveal as="div" className="mb-6 eyebrow text-[#7a8290]">
            A welcome from our principal
          </Reveal>

          <SplitHeading
            as="blockquote"
            lines={[
              "“The early years lay the",
              "foundation for a lifelong",
              "relationship with learning.”",
            ]}
            className="mb-[1.875rem] max-w-[26ch] font-serif text-[clamp(1.6rem,3.2vw,2.375rem)] leading-[1.32] font-light tracking-[-0.015em] italic text-ink"
          />

          <Reveal delay={0.12}>
            <p className="mb-[1.125rem] max-w-[58ch] font-sans text-[1.0rem] leading-[1.72] text-body md:text-[1.09rem]">
              We are dedicated to a nurturing, stimulating environment where every
              child can thrive — supporting each child&apos;s development through
              engaging activities, creative exploration and personal attention.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mb-7 max-w-[58ch] font-sans text-[1.0rem] leading-[1.72] text-body md:text-[1.09rem]">
              Our staff are committed to a warm, safe and enriching atmosphere that
              encourages curiosity and growth. I would warmly invite you to visit us,
              see the classes in action and ask me anything you&apos;d like to know.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center gap-[1.125rem]">
            <div>
              {/* The signature writes itself in, rather than fading */}
              <motion.div
                initial={reduced ? {} : { clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 1.2, delay: 0.25, ease: "easeOut" }}
                className="font-hand text-[1.875rem] leading-none font-medium text-ink"
              >
                Khushboo Gupta
              </motion.div>
              <Reveal delay={0.4}>
                <div className="mt-1 font-sans text-[0.845rem] leading-[1.5] text-muted">
                  Principal, Canvas International Pre-School CHB
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="sm:ml-auto">
              <Button href="/our-school/principals-welcome" variant="outline-dark" size="md" magnetic>
                Read Khushboo&apos;s Welcome
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
