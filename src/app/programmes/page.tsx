import type { Metadata } from "next";
import Link from "next/link";
import { AmberTag, Breadcrumbs, CmsChip, PageHero, Section } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";
import { programmes } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "Programmes | Canvas International Pre-School CHB Jodhpur",
  description:
    "Find the right beginning for your child — each stage of early childhood asks for something different. Programme details to be confirmed by the school.",
  alternates: { canonical: "/programmes" },
};

export default function ProgrammesPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Learning", "/approach"], ["Programmes"]]} />

      <PageHero
        tone="sand"
        eyebrow="Programmes"
        lines={["Find the right beginning", "for your child."]}
        intro="Each stage of early childhood asks for something different — from a two-year-old learning that a parent comes back, to a five-year-old ready for the structure of school. Choose a stage to see how the day is shaped around it."
        className="pt-16"
      />

      <Section className="md:pt-[4.375rem] md:pb-10">
        <div className="grid gap-5">
          {programmes.map((p, i) => {
            const flipped = i % 2 === 1;
            return (
              <Reveal key={p.slug} delay={i * 0.06}>
                <div
                  className={`grid overflow-hidden rounded-2xl border border-line-warm md:grid-cols-[0.42fr_0.58fr] ${
                    flipped ? "md:grid-cols-[0.58fr_0.42fr]" : ""
                  }`}
                >
                  <RevealImage
                    id={p.photo}
                    parallax={5}
                    className={`aspect-[16/11] w-full bg-putty ${flipped ? "md:order-2" : ""}`}
                    sizes="(max-width: 768px) 92vw, 40vw"
                  />
                  <div className={`px-7 py-9 md:px-10 ${flipped ? "md:order-1" : ""}`}>
                    <div className="mb-[1.125rem] flex flex-wrap gap-2">
                      <CmsChip>Age · CMS</CmsChip>
                      <CmsChip>Timings · CMS</CmsChip>
                    </div>
                    <h2 className="mb-3 font-serif text-[1.7rem] leading-[1.15] text-ink md:text-[2.125rem]">
                      {p.name}
                    </h2>
                    <p className="mb-5 max-w-[52ch] font-sans text-[1rem] leading-[1.7] text-body md:text-[1.03rem]">
                      {p.blurb}
                    </p>
                    <Link
                      href={`/programmes/${p.slug}`}
                      className="inline-block border-b-[1.5px] border-line-tan pb-1.5 font-sans text-[0.94rem] font-medium text-plum transition-colors hover:border-plum"
                    >
                      Discover the Programme →
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <section className="bg-cream px-6 pb-12 md:px-14">
        <div className="mx-auto grid w-full max-w-[77.5rem] gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line-warm bg-sand px-10 py-9">
              <h2 className="mb-3 font-serif text-[1.5rem] leading-[1.18] text-ink md:text-[1.75rem]">
                Not sure which stage?
              </h2>
              <p className="mb-[1.375rem] max-w-[46ch] font-sans text-[1rem] leading-[1.7] text-body">
                Enter your child&apos;s date of birth and we will point to the stage
                that usually fits. Eligibility is always confirmed by our admissions
                team.
              </p>
              <Button href="/admissions#finder" variant="primary" size="md" magnetic>
                Where might my child begin?
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-gold-line bg-gold-soft px-10 py-9">
              <div className="mb-4">
                <AmberTag>To confirm</AmberTag>
              </div>
              <p className="m-0 max-w-[48ch] font-sans text-[0.94rem] leading-[1.7] text-gold-ink">
                Four programme names, their age ranges, their timings and a
                one-paragraph description each. Everything else on this page and the
                four child pages is built and waiting.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
