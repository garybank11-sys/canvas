"use client";

import { motion } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/Button";
import type { PhotoId } from "@/lib/photos";

const EASE = [0.16, 1, 0.3, 1] as const;

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none relative z-1 rounded bg-cream/93 px-[9px] py-[7px] font-mono text-[0.69rem] leading-none font-medium tracking-[0.06em] text-ink uppercase">
      {children}
    </span>
  );
}

function PhotoTile({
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
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay: index * 0.07, ease: EASE }}
      className={`group relative flex items-end overflow-hidden rounded-[0.875rem] bg-putty p-[1.125rem] ${className}`}
    >
      <RevealImage
        id={id}
        parallax={7}
        delay={index * 0.05}
        fill
        imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
        sizes={sizes}
      />
      <Chip>{label}</Chip>
    </motion.div>
  );
}

export default function Facilities() {
  return (
    <section id="facilities" className="bg-cream py-14 md:py-[4.5rem]">
      <div className="shell">
        <div className="mb-10 flex flex-wrap items-end gap-8">
          <SplitHeading
            lines={["Spaces made for little explorers."]}
            className="flex-1 basis-[26rem] font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
          />
          <Reveal delay={0.15} className="flex-none sm:ml-auto">
            <ArrowLink href="/facilities">Explore Our School</ArrowLink>
          </Reveal>
        </div>

        <div className="grid auto-rows-[7rem] grid-cols-3 gap-3.5 md:auto-rows-[9.375rem] md:grid-cols-6">
          <PhotoTile
            id="hp-16"
            label="Learning space"
            index={0}
            className="col-span-3 row-span-2"
            sizes="(max-width: 768px) 92vw, 46vw"
          />
          <PhotoTile
            id="hp-17"
            label="Creative space"
            index={1}
            className="col-span-2"
            sizes="(max-width: 768px) 62vw, 31vw"
          />

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
            className="flex items-end rounded-[0.875rem] bg-green p-4"
          >
            <span className="font-serif text-[1.25rem] leading-tight text-green-ink">
              Play
            </span>
          </motion.div>

          <PhotoTile
            id="hp-18"
            label="Reading corner"
            index={3}
            className="col-span-2"
            sizes="(max-width: 768px) 62vw, 31vw"
          />

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
            className="flex items-end rounded-[0.875rem] bg-gold p-4"
          >
            <span className="font-serif text-[1.25rem] leading-tight text-gold-deep">
              Move
            </span>
          </motion.div>

          <PhotoTile
            id="hp-19"
            label="Outdoor area"
            index={5}
            className="col-span-3"
            sizes="(max-width: 768px) 92vw, 46vw"
          />
          <PhotoTile
            id="hp-20"
            label="Children's work"
            index={6}
            className="col-span-3"
            sizes="(max-width: 768px) 92vw, 46vw"
          />
        </div>
      </div>
    </section>
  );
}
