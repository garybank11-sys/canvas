"use client";

import { motion } from "framer-motion";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Placeholder shapes only. The current site's 2024–25 calendar is historical,
 * so nothing is hard-coded — these two cards show the layout a CMS collection
 * will fill, and roll into Past Events once the date passes.
 */
const EVENTS = [
  { day: "00", weekday: "Mon", tone: "bg-plum", weekdayInk: "text-gold-soft" },
  { day: "00", weekday: "Tue", tone: "bg-plum", weekdayInk: "text-cream" },
];

export default function Events() {
  return (
    <section id="parents" className="bg-sand py-14 md:py-[4.5rem]">
      <div className="shell">
        <div className="mb-10 flex flex-wrap items-end gap-8">
          <SplitHeading
            lines={["What's happening at Canvas?"]}
            className="flex-1 basis-[26rem] font-serif text-[clamp(1.9rem,3.8vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
          />
          <Reveal delay={0.15} className="flex-none sm:ml-auto">
            <ArrowLink href="/calendar">View the School Calendar</ArrowLink>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {EVENTS.map((e, i) => (
            <motion.article
              key={e.weekday}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              className="flex overflow-hidden rounded-[0.875rem] border border-line-warm bg-cream"
            >
              <div
                className={`flex w-[5.5rem] flex-none flex-col items-center justify-center gap-0.5 py-5 text-cream ${e.tone}`}
              >
                <span className="font-serif text-[1.875rem] leading-none">{e.day}</span>
                <span
                  className={`font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] uppercase ${e.weekdayInk}`}
                >
                  {e.weekday}
                </span>
              </div>
              <div className="px-6 py-[1.375rem]">
                <span className="mb-3 inline-block rounded bg-gold-soft px-2 py-[5px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
                  Category
                </span>
                <h3 className="mb-2 font-serif text-[1.25rem] leading-[1.2] text-ink">
                  Event title from the CMS
                </h3>
                <p className="font-sans text-[0.875rem] leading-[1.6] text-muted">
                  Short description, one or two lines.
                </p>
              </div>
            </motion.article>
          ))}

          <Reveal delay={0.2}>
            <div className="h-full rounded-[0.875rem] border border-gold-line bg-gold-soft p-[1.625rem]">
              <span className="mb-3.5 inline-block rounded-[5px] bg-gold px-2.5 py-[7px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] text-gold-ink uppercase">
                CMS driven
              </span>
              <p className="font-sans text-[0.9rem] leading-[1.62] text-gold-deep">
                The current site&apos;s 2024–25 calendar is historical, so nothing is
                hard-coded here. Events publish from a collection and roll into Past
                Events once the date passes.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
