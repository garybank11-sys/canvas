import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Canvas Journal — Parent Resources | Canvas International Pre-School CHB",
  description:
    "Notes on early childhood from the people who spend their days with it — written for parents, not for search engines.",
  alternates: { canonical: "/parent-resources" },
};

const TOPICS = [
  "All",
  "Early Learning",
  "Parenting",
  "School Readiness",
  "Communication & Language",
  "Play & Creativity",
  "Emotional Development",
  "Physical Development",
];

const CARDS: { photo: PhotoId; topic: string; title: string; body: string }[] = [
  {
    photo: "hp-23",
    topic: "Play & Creativity",
    title: "Why play matters in early childhood",
    body: "What is actually happening in a child's brain when they appear to be messing about.",
  },
  {
    photo: "hp-3",
    topic: "Parenting",
    title: "Helping your child settle into preschool",
    body: "The first fortnight, and why a long goodbye makes it harder.",
  },
  {
    photo: "hp-7",
    topic: "Communication & Language",
    title: "How phonics supports early literacy",
    body: "Hearing sounds comes a long time before writing letters.",
  },
];

const PLAN = [
  [
    "How to choose a preschool in Jodhpur",
    "What to look for when visiting a preschool",
    "Helping your child settle into preschool",
    "Why play matters in early childhood",
    "What is Personal, Social and Emotional Development?",
  ],
  [
    "How phonics supports early literacy",
    "Gross motor vs fine motor development",
    "Preparing your child for their first day",
    "Why storytelling matters for young children",
    "Building confidence in preschool-age children",
  ],
  [
    "How art supports early childhood development",
    "How preschool helps children make friends",
    "Why field trips matter in early learning",
    "Fine motor activities to try at home",
    "Questions to ask during a preschool visit",
  ],
];

export default function ParentResourcesPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Canvas Journal"]]} />

      <section className="bg-sand px-6 pt-10 pb-10 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Reveal as="div" y={14} className="mb-6 eyebrow text-[#667080]">
            Canvas Journal
          </Reveal>
          <div className="mb-[2.125rem] flex flex-wrap items-end gap-9">
            <SplitHeading
              as="h1"
              lines={["Growing together."]}
              className="max-w-[18ch] flex-1 basis-[30rem] font-serif text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.06] font-light tracking-[-0.026em] text-ink"
            />
            <Reveal delay={0.12} className="flex-1 basis-[20rem]">
              <p className="m-0 max-w-[44ch] font-sans text-[1rem] leading-[1.7] text-body md:text-[1.09rem]">
                Notes on early childhood from the people who spend their days with it
                — written for parents, not for search engines.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex flex-wrap gap-2">
            {TOPICS.map((t, i) => (
              <button
                key={t}
                type="button"
                aria-pressed={i === 0}
                className={`cursor-pointer rounded-full px-[1.125rem] py-3 font-sans text-[0.875rem] leading-none font-medium transition-colors ${
                  i === 0
                    ? "border border-plum bg-plum text-cream"
                    : "border border-line-tan bg-cream text-[#44505e] hover:border-rust"
                }`}
              >
                {t}
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-cream px-6 py-10 pb-12 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          {/* Featured — the one article that exists in full */}
          <Reveal>
            <Link
              href="/parent-resources/questions-to-ask-during-a-preschool-visit"
              className="group mb-8 grid overflow-hidden rounded-[1.125rem] border border-line-warm transition-colors hover:border-rust md:grid-cols-[0.52fr_0.48fr]"
            >
              <div className="overflow-hidden">
                <RevealImage
                  id="pc-gate"
                  parallax={5}
                  className="aspect-[16/11] h-full w-full bg-putty"
                  imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  sizes="(max-width: 768px) 92vw, 48vw"
                />
              </div>
              <div className="flex flex-col justify-center px-8 py-10 md:px-12">
                <div className="mb-[1.125rem] flex items-center gap-2.5">
                  <span className="rounded bg-gold-soft px-2.5 py-[7px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
                    School Readiness
                  </span>
                  <span className="font-sans text-[0.845rem] leading-none text-muted">7 min read</span>
                </div>
                <h2 className="mb-4 font-serif text-[1.6rem] leading-[1.16] tracking-[-0.015em] text-ink md:text-[2.375rem]">
                  Questions to ask during a preschool visit
                </h2>
                <p className="mb-5 max-w-[48ch] font-sans text-[1rem] leading-[1.7] text-body md:text-[1.03rem]">
                  Most parents leave a school tour having asked about fees and
                  timings, and having forgotten the questions that would actually
                  have told them something.
                </p>
                <span className="font-sans text-[0.94rem] font-medium text-plum">Read the article →</span>
              </div>
            </Link>
          </Reveal>

          {/* Upcoming pieces — titles are set; none are written yet, so these
              cards don't link anywhere. */}
          <Stagger className="grid gap-[1.375rem] sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {CARDS.map((c) => (
              <StaggerItem key={c.title} className="overflow-hidden rounded-[0.875rem] border border-line-warm">
                <RevealImage id={c.photo} parallax={4} className="aspect-16/10 w-full bg-putty" sizes="(max-width: 640px) 92vw, 31vw" />
                <div className="px-[1.625rem] pt-6 pb-7">
                  <span className="mb-3.5 inline-block rounded bg-gold-soft px-2.5 py-1.5 font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
                    {c.topic}
                  </span>
                  <h3 className="mb-2.5 font-serif text-[1.5rem] leading-[1.2] text-ink">{c.title}</h3>
                  <p className="m-0 font-sans text-[0.94rem] leading-[1.65] text-body">{c.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <div className="mt-9 rounded-2xl border border-line-warm bg-sand px-[2.375rem] py-[2.125rem]">
              <h2 className="mb-2 font-serif text-[1.44rem] leading-[1.2] text-ink md:text-[1.625rem]">
                The publishing plan
              </h2>
              <p className="mb-6 max-w-[76ch] font-sans text-[0.97rem] leading-[1.7] text-body">
                Fifteen commissioned pieces, each answering a real search. Two a month
                is a realistic pace for a school of this size, and enough to build
                authority within a year. Titles are set; none are written yet.
              </p>
              <div className="grid gap-2.5 font-sans text-[0.94rem] leading-[1.85] text-body md:grid-cols-3 md:gap-x-8">
                {PLAN.map((col, ci) => (
                  <ol key={ci} start={ci * 5 + 1} className="m-0 list-decimal pl-5">
                    {col.map((title) => (
                      <li key={title}>{title}</li>
                    ))}
                  </ol>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
