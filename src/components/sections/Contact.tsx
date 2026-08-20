"use client";

import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import LazyMap, { MAP_DIRECTIONS_URL } from "@/components/page/LazyMap";

export default function Contact() {
  return (
    <section id="contact" className="bg-cream py-14 md:py-[4.5rem]">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <Reveal as="div" className="mb-5 eyebrow text-[#667080]">
            Find us
          </Reveal>

          <SplitHeading
            lines={["Come and meet us", "in Jodhpur."]}
            className="mb-7 max-w-[18ch] font-serif text-[clamp(1.9rem,3.8vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
          />

          <Reveal delay={0.1}>
            <address className="mb-[1.625rem] block font-sans text-[1.03rem] leading-[1.72] not-italic text-body md:text-[1.09rem]">
              Canvas International Pre-School
              <br />
              12/249 Chopasni Housing Board
              <br />
              Jodhpur – 342008
              <br />
              Rajasthan
            </address>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mb-7 grid gap-2.5">
              <a
                href="tel:+917737665414"
                className="w-fit font-sans text-[1rem] font-medium text-plum transition-colors hover:text-plum-deep"
              >
                +91 77376 65414
              </a>
              <a
                href="mailto:canvas.jodhpur@gmail.com"
                className="w-fit font-sans text-[1rem] font-medium text-plum transition-colors hover:text-plum-deep"
              >
                canvas.jodhpur@gmail.com
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="flex flex-wrap gap-3">
              <Button
                href={MAP_DIRECTIONS_URL}
                variant="primary"
                size="md"
                magnetic
              >
                Get Directions
              </Button>
              <Button href="https://wa.me/917737665414" variant="secondary" size="md" magnetic>
                Message on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <LazyMap />
        </Reveal>
      </div>
    </section>
  );
}
