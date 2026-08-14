import type { Metadata } from "next";
import { AmberTag, Breadcrumbs, PageHero } from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import RevealImage from "@/components/motion/RevealImage";

export const metadata: Metadata = {
  title: "Parent Stories | Canvas International Pre-School CHB Jodhpur",
  description:
    "What families tell us about Canvas CHB Jodhpur — five testimonials, unedited, with no ratings, review counts or invented parents.",
  alternates: { canonical: "/parent-stories" },
};

const QUOTES = [
  {
    quote:
      "The school's approach to education is truly holistic. My daughter enjoys going to school every day, and we've seen remarkable improvement in her academics and social skills.",
    name: "Smriti Prasad",
  },
  {
    quote:
      "Canvas International School has exceeded our expectations in every way. The teachers are incredibly supportive, and the facilities are top-notch.",
    name: "Aashutosh Kumar",
  },
  {
    quote:
      "We are so grateful for the caring and professional staff at Canvas International School. Our child feels happy and safe, and we couldn't ask for more.",
    name: "Priti Sinha",
  },
  {
    quote:
      "The engaging curriculum and the emphasis on values have made a huge difference in our child's life. We highly recommend Canvas International School to all parents.",
    name: "Ravi Kumar",
  },
];

export default function ParentStoriesPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Parents", "/parent-resources"], ["Parent Stories"]]} />

      <PageHero
        tone="blue"
        eyebrow="Parent stories"
        lines={["What families tell us."]}
        intro="Five families have written to us about their experience. Their words are here unedited — and there are no ratings, review counts or invented parents anywhere on this page."
        className="pt-16"
      />

      <section className="bg-cream px-6 py-20 md:px-14">
        <div className="mx-auto w-full max-w-[73.75rem]">
          <div className="mb-5 grid items-stretch gap-7 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal className="flex">
              <div className="flex w-full flex-col rounded-[1.125rem] bg-sand px-8 py-9 md:px-12 md:py-11">
                <p className="mb-7 max-w-[36ch] font-serif text-[1.4rem] leading-[1.42] font-light tracking-[-0.01em] text-ink md:text-[2rem]">
                  “Enrolling my child at Canvas International School was the best
                  decision we&apos;ve made. The nurturing environment and dedicated
                  staff have helped my child grow in confidence and skills.”
                </p>
                <div className="mt-auto flex items-center gap-3.5">
                  <span className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full bg-cream font-serif text-[1.19rem] text-plum">
                    N
                  </span>
                  <div>
                    <div className="font-sans text-[1rem] leading-[1.2] font-medium text-ink">Neha Sinha</div>
                    <div className="font-sans text-[0.845rem] leading-[1.4] text-muted">Canvas parent</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <RevealImage
                id="hp-21"
                parallax={6}
                className="h-full min-h-[16rem] w-full rounded-[1.125rem] bg-putty"
                sizes="(max-width: 1024px) 92vw, 34vw"
              />
            </Reveal>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-2" stagger={0.08}>
            {QUOTES.map((q) => (
              <StaggerItem key={q.name} className="rounded-2xl border border-line-warm px-9 py-8">
                <p className="mb-[1.375rem] font-sans text-[1.03rem] leading-[1.68] text-ink md:text-[1.125rem]">
                  “{q.quote}”
                </p>
                <div className="font-sans text-[0.94rem] leading-[1.2] font-medium text-ink">{q.name}</div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <div className="mt-11 grid gap-10 rounded-2xl border border-gold-line bg-gold-soft px-10 py-9 lg:grid-cols-[1.3fr_0.7fr]">
              <div>
                <div className="mb-4">
                  <AmberTag>How to grow this page</AmberTag>
                </div>
                <h2 className="mb-3.5 font-serif text-[1.5rem] leading-[1.18] text-ink md:text-[1.75rem]">
                  A quote is good. A story converts.
                </h2>
                <p className="mb-3.5 max-w-[60ch] font-sans text-[1rem] leading-[1.7] text-gold-ink">
                  Four short quotes cannot do what one parent explaining how their
                  anxious two-year-old settled in can. The template below is ready —
                  it needs families willing to talk, and written permission for their
                  words, their child&apos;s stage and any photograph.
                </p>
                <p className="m-0 max-w-[60ch] font-sans text-[0.94rem] leading-[1.7] text-gold-ink">
                  Ask two or three families at the end of a good term. Nobody&apos;s
                  story here will be written by us.
                </p>
              </div>
              <div className="rounded-xl border border-line-warm bg-cream p-[1.625rem]">
                <div className="mb-3.5 font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] text-gold-ink uppercase">
                  Story fields
                </div>
                <ul className="m-0 grid list-disc gap-1 pl-[1.125rem] font-sans text-[0.9rem] leading-[1.85] text-body">
                  <li>Parent name</li>
                  <li>Child&apos;s stage or programme</li>
                  <li>Short pull quote</li>
                  <li>Longer experience, 150–300 words</li>
                  <li>Optional photograph</li>
                  <li>Consent recorded · required</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
