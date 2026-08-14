import type { Metadata } from "next";
import { Breadcrumbs, DefinitionRow, PageHero } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "PSED — Growing the Whole Child | Canvas International Pre-School CHB",
  description:
    "How Canvas places Personal, Social and Emotional Development at the heart of children's early experiences — and what it looks like in practice.",
  alternates: { canonical: "/learning/psed" },
};

const STRANDS = [
  {
    dot: "bg-peach",
    title: "Personal",
    small: "Confidence, independence and a growing sense of self.",
    long: "A three-year-old who can hang up their own bag has learned something bigger than tidiness. Independence in small practical things is how children build the belief that they are capable — and that belief is what makes them willing to attempt something they might get wrong.",
    practice:
      "choosing their own activity, managing their own belongings, being trusted with a job, being allowed to struggle briefly before help arrives.",
  },
  {
    dot: "bg-gold",
    title: "Social",
    small: "Friendships, cooperation, communication and belonging.",
    long: "Sharing is not a rule children absorb by being told. It is a skill built through hundreds of small negotiations over the same red truck, with an adult nearby who helps put words to what each child wants. Belonging matters just as much: a child who has someone to sit with will want to come back tomorrow.",
    practice: "group activities, turn-taking games, paired tasks, celebrations shared with the whole school.",
  },
  {
    dot: "bg-green",
    title: "Emotional",
    small: "Recognising feelings, expressing emotions and developing self-regulation.",
    long: "Very young children feel things at full volume and have almost no vocabulary for any of it. Giving a child the word for what is happening to them — cross, disappointed, worried, left out — is the beginning of being able to handle it. Nobody expects a three-year-old to self-regulate. We expect to help them practise.",
    practice: "naming feelings out loud, calm responses to upset, predictable routines, stories about characters who find things hard.",
  },
  {
    dot: "bg-blue",
    title: "Development",
    small: "Physical, communication, language and wider developmental experiences.",
    long: "PSED does not happen in a separate lesson. It runs through phonics, through climbing, through art, through the walk to the field-trip bus. A child who can ask for help gets more out of a phonics session; a child who trusts an adult will attempt the climbing frame.",
    practice: "gross and fine motor activities, phonics, sport and movement, field trips, creative work.",
  },
];

export default function PsedPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Learning", "/approach"], ["PSED"]]} />

      <PageHero
        tone="ink"
        eyebrow="Personal, social & emotional development"
        lines={["Growing the whole child."]}
        intro="Canvas places Personal, Social and Emotional Development at the heart of children's early experiences. It is not the soft part of early years — it is the part that decides whether everything else lands."
        className="pt-16"
      />

      <DefinitionRow question="What is Personal, Social and Emotional Development?">
        PSED is how a young child learns to understand themselves, get along with
        other people and manage their feelings. It covers confidence and
        independence, friendships and cooperation, and recognising and regulating
        emotions. At Canvas it sits alongside physical development, communication
        and language rather than behind them.
      </DefinitionRow>

      <section className="bg-cream px-6 py-20 md:px-14 md:py-[5.5rem]">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <div className="grid gap-0.5 overflow-hidden rounded-2xl border border-line-warm bg-line-warm">
            {STRANDS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="grid bg-cream md:grid-cols-[0.34fr_0.66fr]">
                  <div className="px-9 pt-10 pb-6 md:border-r md:border-line-warm md:pb-10">
                    <span className={`mb-5 block h-11 w-11 rounded-full ${s.dot}`} />
                    <h2 className="mb-2.5 font-serif text-[1.6rem] leading-[1.15] text-ink md:text-[2rem]">
                      {s.title}
                    </h2>
                    <p className="m-0 font-sans text-[0.97rem] leading-[1.68] text-muted">{s.small}</p>
                  </div>
                  <div className="px-9 pt-2 pb-10 md:py-10">
                    <p className="mb-[1.125rem] max-w-[70ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.06rem]">
                      {s.long}
                    </p>
                    <p className="m-0 max-w-[70ch] font-sans text-[0.94rem] leading-[1.7] text-muted">
                      <em>In practice:</em> {s.practice}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-[1.625rem] flex flex-wrap gap-3">
            <Button href="/approach" variant="primary" size="lg" magnetic>
              Explore Our Approach
            </Button>
            <Button href="/life-at-canvas/a-day-at-canvas" variant="secondary" size="lg">
              See A Day at Canvas
            </Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
