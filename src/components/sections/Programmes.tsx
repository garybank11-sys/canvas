"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import RevealImage from "@/components/motion/RevealImage";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { PhotoId } from "@/lib/photos";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Programme names, ages and outcomes are deliberately unfilled — the design
 * flags them as "to confirm by the school" and warns against borrowing copy
 * from another preschool. Wire this array to the CMS when Canvas supplies it.
 */
const PROGRAMMES: { id: string; photo: PhotoId; href: string }[] = [
  { id: "01", photo: "hp-3", href: "/programmes/programme-01" },
  { id: "02", photo: "hp-4", href: "/programmes/programme-02" },
  { id: "03", photo: "hp-5", href: "/programmes/programme-03" },
  { id: "04", photo: "hp-6", href: "/programmes/programme-04" },
];

export default function Programmes() {
  return (
    <section id="learning" className="bg-sand py-24 md:py-[6.5rem]">
      <div className="shell">
        <div className="mb-[2.875rem] flex flex-wrap items-end gap-8">
          <div className="flex-1 basis-[30rem]">
            <Reveal as="div" className="mb-5 eyebrow text-[#75624d]">
              Programmes
            </Reveal>
            <SplitHeading
              lines={["Find the right beginning", "for your child."]}
              className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-light tracking-[-0.02em] text-ink"
            />
          </div>
          <Reveal delay={0.15} className="flex-1 basis-[19rem]">
            <p className="max-w-[44ch] font-sans text-[1.06rem] leading-[1.68] text-body">
              Each stage of early childhood asks for something different. Choose a
              stage to see how the day is shaped around it.
            </p>
          </Reveal>
        </div>

        <div className="mb-[1.625rem] grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMMES.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.85, delay: i * 0.09, ease: EASE }}
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="h-full"
              >
                <Link
                  href={p.href}
                  className="group block h-full overflow-hidden rounded-[0.875rem] border border-line-warm bg-cream transition-colors duration-400 hover:border-rust"
                >
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                      <RevealImage
                        id={p.photo}
                        parallax={4}
                        delay={i * 0.06}
                        className="aspect-4/3 w-full bg-putty"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                      />
                    </div>
                  </div>

                  <div className="px-[1.375rem] pt-[1.375rem] pb-[1.625rem]">
                    <span className="mb-3.5 inline-block rounded bg-gold-soft px-2 py-1.5 font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
                      Age · to confirm
                    </span>
                    <h3 className="mb-2 font-serif text-[1.5rem] leading-[1.2] text-ink">
                      Programme {p.id}
                    </h3>
                    <p className="mb-[1.125rem] font-sans text-[0.9rem] leading-[1.6] text-muted">
                      Short developmental description supplied by the school.
                    </p>
                    <span className="inline-flex items-center gap-1.5 font-sans text-[0.875rem] font-medium text-plum">
                      Explore Programme
                      <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Content-gap notice carried straight through from the design */}
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-5 rounded-xl border border-gold-line bg-gold-soft px-6 py-5">
            <span className="flex-none rounded-[5px] bg-gold px-2.5 py-[7px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] text-gold-ink uppercase">
              To confirm
            </span>
            <p className="flex-1 basis-[26rem] font-sans text-[0.94rem] leading-[1.6] text-gold-deep">
              Programme names, age ranges, timings and outcomes must come from Canvas
              CHB Jodhpur. Nothing here is borrowed from another school. Once
              supplied, each card links to a full programme page and feeds the
              age-guidance tool below.
            </p>
            <Link
              href="/admissions#finder"
              className="flex-none font-sans text-[0.9rem] font-medium text-plum hover:underline"
            >
              See the age-guidance tool →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
