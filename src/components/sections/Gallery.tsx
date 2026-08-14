"use client";

import { motion } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import type { PhotoId } from "@/lib/photos";

const EASE = [0.16, 1, 0.3, 1] as const;

function Frame({
  id,
  label,
  className,
  index,
  sizes,
}: {
  id: PhotoId;
  label: string;
  className: string;
  index: number;
  sizes: string;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay: index * 0.06, ease: EASE }}
      className={`group relative m-0 flex items-end overflow-hidden rounded-xl bg-putty p-3.5 ${className}`}
    >
      <RevealImage
        id={id}
        parallax={8}
        delay={index * 0.04}
        fill
        imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
        sizes={sizes}
      />
      <figcaption className="pointer-events-none relative z-1 rounded bg-cream/93 px-[9px] py-[7px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.1em] text-ink uppercase">
        {label}
      </figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="bg-cream py-24 md:py-[6.5rem]">
      <div className="shell">
        <div className="mb-10 flex flex-wrap items-end gap-8">
          <div className="flex-1 basis-[26rem]">
            <Reveal as="div" className="mb-5 eyebrow text-[#75624d]">
              Life at Canvas
            </Reveal>
            <SplitHeading
              lines={["Childhood, as it happens."]}
              className="font-serif text-[clamp(2rem,4vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
            />
          </div>
          <Reveal delay={0.15} className="flex-none sm:ml-auto">
            <Button href="/life-at-canvas" variant="primary" size="md" magnetic>
              View Life at Canvas
            </Button>
          </Reveal>
        </div>

        <div className="grid auto-rows-[6.5rem] grid-cols-3 gap-3 md:auto-rows-[8.25rem] md:grid-cols-5">
          <Frame
            id="hp-22"
            label="Create"
            index={0}
            className="row-span-2"
            sizes="(max-width: 768px) 32vw, 19vw"
          />
          <Frame
            id="hp-23"
            label="Explore"
            index={1}
            className="col-span-2"
            sizes="(max-width: 768px) 64vw, 38vw"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="rounded-xl bg-gold"
          />

          <Frame
            id="hp-24"
            label="Celebrate"
            index={3}
            className="row-span-2"
            sizes="(max-width: 768px) 32vw, 19vw"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
            className="rounded-xl bg-peach"
          />

          <Frame
            id="hp-25"
            label="Move"
            index={5}
            className=""
            sizes="(max-width: 768px) 32vw, 19vw"
          />
          <Frame
            id="hp-26"
            label="Video"
            index={6}
            className=""
            sizes="(max-width: 768px) 32vw, 19vw"
          />
        </div>
      </div>
    </section>
  );
}
