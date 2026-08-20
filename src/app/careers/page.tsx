import type { Metadata } from "next";
import { Breadcrumbs, Section } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers | Canvas International Pre-School CHB Jodhpur",
  description:
    "Work where the first five years happen — teaching and support roles at Canvas CHB Jodhpur. Send a CV and a short note about why early years.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Our School", "/about"], ["Careers"]]} />

      <section className="bg-gold px-6 py-10 md:px-14 md:py-14">
        <div className="mx-auto grid w-full max-w-[77.5rem] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <Reveal as="div" className="mb-[1.625rem] eyebrow text-gold-deep">
              Join our team
            </Reveal>
            <SplitHeading
              as="h1"
              lines={["Work where the first", "five years happen."]}
              className="mb-[1.625rem] max-w-[20ch] font-serif text-[clamp(2.1rem,4.2vw,3.75rem)] leading-[1.06] font-light tracking-[-0.026em] text-ink"
            />
            <Reveal delay={0.14}>
              <p className="m-0 max-w-[52ch] font-sans text-[1.06rem] leading-[1.66] text-ink-soft md:text-[1.19rem]">
                Early years is the part of education where an individual adult makes
                the most difference to an individual child. If that appeals to you,
                we would like to hear from you.
              </p>
            </Reveal>
          </div>
          <RevealImage
            id="hp-10"
            parallax={6}
            className="order-first aspect-4/3 w-full rounded-[1.25rem] bg-putty lg:order-none"
            sizes="(max-width: 1024px) 92vw, 38vw"
          />
        </div>
      </section>

      <Section>
        <div className="grid items-start gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SplitHeading
              lines={["What it's like to teach here"]}
              className="mb-5 font-serif text-[clamp(1.7rem,3.2vw,2.375rem)] leading-[1.14] font-light tracking-[-0.02em] text-ink"
            />
            {[
              "Our staff are passionate about working with young children, and the school is built around giving them the conditions to do it well: time with individual children, support from colleagues, and ongoing training.",
              "You would be joining a small team where you are known, not a department. You would be trusted to notice what a particular child needs and to act on it. And you would be expected to keep learning, because early-years practice moves and we intend to move with it.",
              "Formal qualifications matter, but so does temperament. We are looking for people who are genuinely interested in what a three-year-old is thinking.",
            ].map((para, i) => (
              <Reveal key={i} delay={0.06 + i * 0.05}>
                <p className={`max-w-[62ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem] ${i === 2 ? "mb-[2.125rem]" : "mb-5"}`}>
                  {para}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="grid gap-0.5 overflow-hidden rounded-[0.875rem] border border-line-warm bg-line-warm sm:grid-cols-2">
                {["Teaching roles", "Support roles"].map((t) => (
                  <div key={t} className="bg-cream px-7 py-[1.625rem]">
                    <h3 className="mb-2 font-serif text-[1.31rem] leading-[1.2] text-ink">{t}</h3>
                    <p className="m-0 inline-block rounded-md border border-gold-line bg-gold-soft px-[11px] py-2 font-sans text-[0.9rem] leading-[1.65] text-gold-ink">
                      Open positions and requirements to be confirmed
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-line-warm bg-sand px-9 py-[2.125rem]">
              <h2 className="mb-3 font-serif text-[1.5rem] leading-[1.2] text-ink md:text-[1.69rem]">
                How to apply
              </h2>
              <p className="mb-6 font-sans text-[1rem] leading-[1.7] text-body">
                Send a CV and a short note about why early years, to the school
                office. We read everything, and we reply.
              </p>
              <div className="mb-6 grid gap-2.5">
                <Button href="mailto:canvas.jodhpur@gmail.com" variant="primary" size="md" className="w-full">
                  Email your CV
                </Button>
                <Button href="tel:+917737665414" variant="secondary" size="md" className="w-full">
                  Call the school office
                </Button>
              </div>
              <p className="m-0 font-sans text-[0.875rem] leading-[1.65] text-muted">
                All appointments are subject to the school&apos;s safeguarding
                checks.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
    </main>
  );
}
