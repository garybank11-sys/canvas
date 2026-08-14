import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Questions to Ask During a Preschool Visit | Canvas Journal",
  description:
    "The questions that produce revealing answers on a preschool tour — and two things to notice without asking. From Canvas International Pre-School CHB Jodhpur.",
  alternates: {
    canonical: "/parent-resources/questions-to-ask-during-a-preschool-visit",
  },
};

/** The one Journal article written out in full — the standard the other
 *  fourteen commissioned pieces need to meet. */

function H3({ children }: { children: React.ReactNode }) {
  return (
    <Reveal as="h2" className="mt-11 mb-4 font-serif text-[1.5rem] leading-[1.2] tracking-[-0.012em] text-ink md:text-[2rem]">
      {children}
    </Reveal>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <p className="mb-6 font-sans text-[1.09rem] leading-[1.78] text-ink md:text-[1.19rem]">{children}</p>
    </Reveal>
  );
}

export default function ArticlePage() {
  return (
    <main id="main">
      <Breadcrumbs
        trail={[["Home", "/"], ["Canvas Journal", "/parent-resources"], ["Questions to ask during a preschool visit"]]}
      />

      <article className="bg-cream px-6 pt-14 pb-20 md:px-14">
        <header className="mx-auto w-full max-w-[47.5rem]">
          <Reveal className="mb-6 flex items-center gap-2.5">
            <span className="rounded bg-gold-soft px-2.5 py-[7px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
              School Readiness
            </span>
            <span className="font-sans text-[0.845rem] leading-none text-muted">7 min read</span>
          </Reveal>
          <SplitHeading
            as="h1"
            lines={["Questions to ask during", "a preschool visit"]}
            className="mb-6 font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-light tracking-[-0.024em] text-ink"
          />
          <Reveal delay={0.1}>
            <p className="mb-7 font-sans text-[1.13rem] leading-[1.6] text-body md:text-[1.31rem]">
              Most parents leave a school tour having asked about fees and timings,
              and having forgotten the questions that would actually have told them
              something.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 border-y border-line-warm py-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sand font-serif text-[1.06rem] text-plum">
                C
              </span>
              <div>
                <div className="font-sans text-[0.9rem] leading-[1.2] font-medium text-ink">
                  Canvas International Pre-School CHB
                </div>
                <div className="font-sans text-[0.81rem] leading-[1.4] text-muted">
                  Author and date from the CMS
                </div>
              </div>
            </div>
          </Reveal>
        </header>

        <div className="mx-auto mt-10 w-full max-w-[62.5rem]">
          <RevealImage
            id="pc-gate"
            parallax={7}
            className="aspect-[21/9] w-full rounded-[1.125rem] bg-putty"
            sizes="(max-width: 1024px) 92vw, 62rem"
          />
        </div>

        <div className="mx-auto mt-10 w-full max-w-[47.5rem]">
          <P>
            A school tour is short, you are nervous, and the person showing you round
            is good at showing people round. It is very easy to come away with a warm
            feeling and no information.
          </P>
          <P>
            The questions below are the ones that tend to produce revealing answers.
            None of them are hostile — a good school will enjoy being asked.
          </P>

          <H3>&ldquo;What happens when a child won&apos;t stop crying at drop-off?&rdquo;</H3>
          <P>
            This is the single most useful question you can ask, because every
            preschool deals with it weekly and the answer reveals the school&apos;s
            whole temperament. Listen for whether the response is about the child or
            about the routine. A school that says &ldquo;we distract them and
            they&apos;re fine in five minutes&rdquo; may well be right, but a school
            that describes a specific child and what worked for that particular child
            is telling you something better.
          </P>
          <P>Ask the follow-up too: will someone call me if it goes on?</P>

          <H3>&ldquo;Can I see the room when the children are in it?&rdquo;</H3>
          <P>
            An empty classroom tells you about furniture. A classroom in use tells
            you about noise level, whether children move freely, whether adults are
            kneeling at child height or standing at the front, and whether the
            children look at the visitor with curiosity or with relief. If a tour is
            only ever offered outside session hours, gently ask why.
          </P>

          <Reveal>
            <blockquote className="my-9 border-l-[3px] border-gold pl-7">
              <p className="m-0 font-serif text-[1.4rem] leading-[1.5] font-light italic text-ink md:text-[1.69rem]">
                Watch what the children do when the adult stops directing them. That
                is the school&apos;s real curriculum.
              </p>
            </blockquote>
          </Reveal>

          <H3>&ldquo;What do you do about the child nobody wants to sit next to?&rdquo;</H3>
          <P>
            Every group of small children has one, temporarily. How a school handles
            it tells you how yours would be handled if the term ever came round to
            them. You are listening for something active — a teacher who pairs
            children deliberately, who notices, who does not treat friendship as
            something that happens on its own.
          </P>

          <H3>&ldquo;How will I know how my child&apos;s week has gone?&rdquo;</H3>
          <P>
            Not &ldquo;do you have an app&rdquo;. Ask what a normal update actually
            contains. &ldquo;Ate well, happy day&rdquo; is a receipt. &ldquo;She has
            started asking to be the one who hands out the cups&rdquo; is information
            about your child. Ask how often you would meet a teacher properly, and
            who you contact between those meetings.
          </P>

          <H3>&ldquo;Who has been here longest, and who is newest?&rdquo;</H3>
          <P>
            An indirect way of asking about staff turnover, which matters enormously
            in early years. Young children attach to individual adults, and a school
            where teachers stay is a school where your child will not have to keep
            starting again. You are not looking for a perfect answer, just an honest
            one.
          </P>

          <H3>Two things to notice without asking</H3>
          <P>
            First, whether children&apos;s own work is on the walls, or whether the
            displays were made by adults. Both look nice; only one of them tells you
            whose room it is. Second, whether staff greet the children you walk past
            by name.
          </P>

          <Reveal>
            <div className="mt-12 rounded-2xl bg-sand px-10 py-9">
              <h2 className="mb-2.5 font-serif text-[1.5rem] leading-[1.2] text-ink md:text-[1.69rem]">
                Come and ask us these.
              </h2>
              <p className="mb-[1.375rem] max-w-[52ch] font-sans text-[1rem] leading-[1.7] text-body md:text-[1.03rem]">
                Tours at Canvas are led by our principal, Mrs Khushboo Gupta, and run
                throughout the year. Bring the list.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/admissions#visit" variant="primary" size="md" magnetic>
                  Book a School Visit
                </Button>
                <Button href="/life-at-canvas/a-day-at-canvas" variant="secondary" size="md">
                  Read A Day at Canvas
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </article>
    </main>
  );
}
