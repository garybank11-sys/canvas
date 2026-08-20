import type { Metadata } from "next";
import { AmberTag, Breadcrumbs } from "@/components/page";
import ContactForm from "@/components/page/ContactForm";
import LazyMap from "@/components/page/LazyMap";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact Canvas International Pre-School | Chopasni Jodhpur",
  description:
    "Visit us at 12/249 Chopasni Housing Board, Jodhpur. Call +91 77376 65414, message on WhatsApp, or send us a message — we'll come back to you.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Contact"]]} />

      <section className="bg-sand px-6 pt-10 pb-12 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Reveal as="div" y={14} className="mb-6 eyebrow text-[#667080]">
            Contact
          </Reveal>
          {/* No max-width: at 20ch this wrapped to two lines and left a
              526x190 band of bare sand beside it. Unconstrained it sets on one
              line from 768px up and wraps naturally on phones. */}
          <SplitHeading
            as="h1"
            lines={["Come and meet us in Jodhpur."]}
            className="mb-[1.875rem] font-serif text-[clamp(2rem,4.3vw,3.875rem)] leading-[1.06] font-light tracking-[-0.026em] text-ink"
          />
          <Stagger className="grid gap-0.5 overflow-hidden rounded-[0.875rem] border border-line-warm bg-line-warm md:grid-cols-3" stagger={0.09}>
            <StaggerItem className="bg-cream px-8 py-[1.875rem]">
              <div className="mb-3.5 eyebrow text-[#667080]">Visit</div>
              <address className="m-0 font-sans text-[1.03rem] leading-[1.7] not-italic text-ink">
                Canvas International Pre-School
                <br />
                12/249 Chopasni Housing Board
                <br />
                Jodhpur – 342008
                <br />
                Rajasthan
              </address>
            </StaggerItem>
            <StaggerItem className="bg-cream px-8 py-[1.875rem]">
              <div className="mb-3.5 eyebrow text-[#667080]">Talk</div>
              <div className="grid gap-3">
                <a href="tel:+917737665414" className="font-sans text-[1.19rem] leading-[1.3] font-medium text-plum">
                  +91 77376 65414
                </a>
                <a
                  href="https://wa.me/917737665414"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-sans text-[1rem] leading-[1.3] text-body hover:text-plum"
                >
                  WhatsApp the school office
                </a>
                <a href="mailto:canvas.jodhpur@gmail.com" className="font-sans text-[1rem] leading-[1.3] text-body hover:text-plum">
                  canvas.jodhpur@gmail.com
                </a>
              </div>
            </StaggerItem>
            <StaggerItem className="bg-cream px-8 py-[1.875rem]">
              <div className="mb-3.5 eyebrow text-[#667080]">Follow</div>
              <div className="grid justify-items-start gap-3">
                <a
                  href="https://www.instagram.com/canvas_chb_official/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-sans text-[1rem] leading-[1.3] text-body hover:text-plum"
                >
                  Instagram · @canvas_chb_official
                </a>
                <span className="font-sans text-[1rem] leading-[1.3] text-body">
                  Facebook · Canvas CHB Jodhpur
                </span>
                <span className="rounded-md border border-gold-line bg-gold-soft px-2.5 py-2 font-sans text-[0.875rem] leading-[1.5] text-gold-ink">
                  Office hours to be confirmed
                </span>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="bg-cream px-6 py-12 md:px-14">
        <div className="mx-auto grid w-full max-w-[77.5rem] items-start gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="mb-2.5 font-serif text-[1.7rem] leading-[1.14] font-light tracking-[-0.02em] text-ink md:text-[2.25rem]">
                Send us a message
              </h2>
              <p className="mb-7 max-w-[48ch] font-sans text-[1rem] leading-[1.7] text-body md:text-[1.03rem]">
                For an admissions enquiry, the visit form gives us what we need in
                three short steps. This one is for everything else.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>

          <div>
            <Reveal>
              <LazyMap className="mb-5 aspect-4/3" />
            </Reveal>
            <Reveal delay={0.08} className="mb-[1.625rem] flex flex-wrap gap-3">
              <Button
                href="https://www.openstreetmap.org/?mlat=26.256&mlon=73.014#map=17/26.256/73.014"
                variant="primary"
                size="md"
                magnetic
              >
                Get Directions
              </Button>
              <Button href="/admissions#visit" variant="secondary" size="md">
                Book a Visit Instead
              </Button>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="rounded-xl border border-gold-line bg-gold-soft px-6 py-[1.375rem]">
                <div className="mb-3.5">
                  <AmberTag>Not claimed</AmberTag>
                </div>
                <p className="m-0 font-sans text-[0.9rem] leading-[1.65] text-gold-ink">
                  No parking, no transport routes, no office hours and no Google
                  rating appear anywhere on this page. Every one of those is easy to
                  state and easy to get wrong, so they wait for the school.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
