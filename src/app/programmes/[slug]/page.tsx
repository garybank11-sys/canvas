import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AmberNote,
  Breadcrumbs,
  CmsChip,
  Section,
  ToConfirm,
} from "@/components/page";
import { FaqItem, FaqList } from "@/components/page/Faq";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";
import { programmeBySlug, programmes } from "@/lib/programmes";

/**
 * One template, four pages — the anatomy every programme page follows once
 * the school supplies names, ages, timings and copy. Everything amber below
 * is a CMS field awaiting real data.
 */

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = programmeBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name} | Canvas International Pre-School CHB Jodhpur`,
    description:
      "Programme details — age range, timings and focus areas — to be confirmed by Canvas CHB Jodhpur.",
    alternates: { canonical: `/programmes/${p.slug}` },
  };
}

const FOCUS = [
  { title: "Personal, social & emotional", body: "Priorities for this stage." },
  { title: "Communication & language", body: "Priorities for this stage." },
  { title: "Physical development", body: "Priorities for this stage." },
  { title: "Early literacy & numeracy", body: "Where applicable to this stage." },
  { title: "Creative expression", body: "Priorities for this stage." },
];

const DAY = [
  { n: "01", ink: "text-rust", title: "Arrive" },
  { n: "02", ink: "text-gold-deep", title: "Explore" },
  { n: "03", ink: "text-[#2f8577]", title: "Talk & read" },
  { n: "04", ink: "text-[#2c5686]", title: "Move" },
  { n: "05", ink: "text-rust", title: "Create" },
  { n: "06", ink: "text-plum", title: "Reflect" },
];

export default async function ProgrammePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = programmeBySlug(slug);
  if (!p) notFound();
  const next = p.next ? programmeBySlug(p.next) : null;

  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Programmes", "/programmes"], [p.name]]} />

      <section className="bg-sand px-6 py-16 md:px-14 md:py-20">
        <div className="mx-auto grid w-full max-w-[77.5rem] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <Reveal className="mb-[1.625rem] flex flex-wrap gap-2.5">
              <CmsChip>Age range · CMS</CmsChip>
              <CmsChip>Timings · CMS</CmsChip>
            </Reveal>
            <SplitHeading
              lines={[p.name]}
              className="mb-6 font-serif text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.06] font-light tracking-[-0.026em] text-ink"
            />
            <Reveal delay={0.12}>
              <p className="mb-8 max-w-[52ch] font-sans text-[1.06rem] leading-[1.68] text-body md:text-[1.19rem]">
                Two or three sentences of introductory narrative, written for a parent
                deciding whether this is the right stage for their child. Warm,
                specific, no jargon.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="flex flex-wrap gap-3">
              <Button href="/admissions#visit" variant="primary" size="lg" magnetic>
                Book a Visit
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Ask About This Stage
              </Button>
            </Reveal>
          </div>
          {/* Image first when the columns stack (1024 rule) */}
          <RevealImage
            id={p.photo}
            parallax={6}
            className="order-first aspect-4/3 w-full rounded-[1.25rem] bg-putty lg:order-none"
            sizes="(max-width: 1024px) 92vw, 44vw"
          />
        </div>
      </section>

      <Section className="md:py-[5.5rem]">
        <div className="grid items-start gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-[4.375rem]">
          <div>
            <SplitHeading
              lines={["Your child at this stage"]}
              className="mb-5 font-serif text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.12] font-light tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.08}>
              <p className="mb-[1.125rem] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.09rem]">
                A short, honest description of what children are typically like at
                this age — what excites them, what they find hard, what they have
                just started to be able to do.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="m-0 font-sans text-[0.94rem] leading-[1.7] text-muted">
                This section is what makes a programme page useful rather than
                promotional. It should sound like someone who has spent a lot of time
                with children of this age, because it is written by someone who has.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal as="div" className="mb-[1.375rem] font-sans text-[0.94rem] font-medium tracking-[0.06em] text-[#7a8290] uppercase">
              What we focus on
            </Reveal>
            <Stagger className="grid gap-0.5 overflow-hidden rounded-[0.875rem] border border-line-warm bg-line-warm sm:grid-cols-2" stagger={0.06}>
              {FOCUS.map((f) => (
                <StaggerItem key={f.title} className="bg-cream px-[1.625rem] py-6">
                  <h3 className="mb-2 font-serif text-[1.31rem] leading-[1.2] text-ink">{f.title}</h3>
                  <p className="m-0 font-sans text-[0.9rem] leading-[1.62] text-body">{f.body}</p>
                </StaggerItem>
              ))}
              <StaggerItem className="bg-gold-soft px-[1.625rem] py-6">
                <h3 className="mb-2 font-serif text-[1.31rem] leading-[1.2] text-gold-ink">
                  Understanding the world
                </h3>
                <p className="m-0 font-sans text-[0.9rem] leading-[1.62] text-gold-ink">
                  Editable per programme in the CMS.
                </p>
              </StaggerItem>
            </Stagger>
          </div>
        </div>
      </Section>

      <Section bg="bg-sand" className="md:py-20">
        <SplitHeading
          lines={["An example day at this stage"]}
          className="mb-8 font-serif text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.12] font-light tracking-[-0.02em] text-ink"
        />
        <Stagger className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6" stagger={0.06}>
          {DAY.map((d) => (
            <StaggerItem key={d.n} className="rounded-xl border border-line-warm bg-cream p-5">
              <div className={`mb-3 font-mono text-[0.81rem] leading-none ${d.ink}`}>{d.n}</div>
              <h3 className="m-0 font-serif text-[1.125rem] leading-[1.2] text-ink">{d.title}</h3>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.15}>
          <p className="mt-5 mb-0 rounded-lg border border-gold-line bg-gold-soft px-[1.125rem] py-3.5 font-sans text-[0.875rem] leading-[1.6] text-gold-ink">
            Real times can be added per programme once the school confirms its hours.
            Until then the sequence carries the meaning without pretending to a
            schedule.
          </p>
        </Reveal>
      </Section>

      <section className="bg-cream px-6 py-20 md:px-14 md:py-[5.5rem]">
        <div className="mx-auto w-full max-w-[62.5rem]">
          <SplitHeading
            lines={["Questions parents ask about this stage"]}
            className="mb-8 font-serif text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.12] font-light tracking-[-0.02em] text-ink"
          />
          <FaqList>
            <FaqItem question="Is my child old enough for this programme?" index={0}>
              <p className="m-0">
                <ToConfirm>[Age criteria to be confirmed by Canvas.]</ToConfirm> Call
                the office and we will talk it through with you.
              </p>
            </FaqItem>
            <FaqItem question="What if my child has never been to school before?" index={1}>
              <p className="m-0">
                Most children joining this stage haven&apos;t. The school runs a
                well-established transition programme with defined procedures so that
                no child is left out, whatever point they start at.
              </p>
            </FaqItem>
            <FaqItem question="What happens after this stage?" index={2} last>
              <p className="m-0">
                Children move on prepared and confident for the next phase of their
                learning journey.{" "}
                <ToConfirm>[Next-stage link to be set once programmes are named.]</ToConfirm>
              </p>
            </FaqItem>
          </FaqList>
        </div>
      </section>

      <section className="bg-plum px-6 py-[4.375rem] md:px-14">
        <div className="mx-auto flex w-full max-w-[77.5rem] flex-wrap items-center gap-7">
          <Reveal className="flex-1 basis-[28rem]">
            <h2 className="mb-2.5 font-serif text-[1.7rem] leading-[1.15] font-light tracking-[-0.02em] text-cream md:text-[2.125rem]">
              Next stage
            </h2>
            <p className="m-0 max-w-[52ch] font-sans text-[1rem] leading-[1.7] text-cream/70">
              Every programme page ends by pointing at the one after it, so parents
              can see the whole path through the school.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="sm:ml-auto">
            <Button
              href={next ? `/programmes/${next.slug}` : "/admissions"}
              variant="gold"
              size="lg"
              magnetic
            >
              {next ? "Discover the Next Programme" : "Ask About What Comes Next"}
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream px-6 py-10 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <AmberNote>
            This page is the reusable template for all four programmes. Ages,
            timings, focus copy and FAQs publish from the programme collection once
            Canvas supplies them.
          </AmberNote>
        </div>
      </section>
    </main>
  );
}
