import type { Metadata } from "next";
import { Breadcrumbs, ClosingBand } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";
import type { PhotoId } from "@/lib/photos";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "A Day at Canvas | Canvas International Pre-School CHB Jodhpur",
  description:
    "What your child actually does all morning at Canvas — the same rhythm most days, which is exactly why young children settle into it.",
  alternates: { canonical: "/life-at-canvas/a-day-at-canvas" },
};

const STEPS: {
  n: string;
  dot: string;
  num: string;
  title: string;
  body: string;
  media?: ReactNode;
}[] = [
  {
    n: "01",
    dot: "bg-peach",
    num: "text-plum",
    title: "Arrive & settle",
    body: "Bags on hooks, shoes off, a familiar face at the door. Some children run in; some need a minute and a hand. Both are fine. The routine is the same every morning on purpose — knowing what happens next is what makes a small child brave.",
    media: (
      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <RevealImage id="hp-9" parallax={5} className="aspect-video w-full rounded-xl bg-putty" sizes="(max-width: 640px) 92vw, 40vw" />
        <RevealImage id="lr-7" parallax={5} delay={0.08} className="aspect-video w-full rounded-xl bg-putty" sizes="(max-width: 640px) 92vw, 28vw" />
      </div>
    ),
  },
  {
    n: "02",
    dot: "bg-gold",
    num: "text-gold-deep",
    title: "Explore & discover",
    body: "Hands-on activities laid out to be chosen, not assigned. A teacher moves between them, asking the question that pushes a child one step further than they would have gone alone. This is where independence gets practised.",
  },
  {
    n: "03",
    dot: "bg-green",
    num: "text-[#26705f]",
    title: "Talk, read & listen",
    body: "Stories, songs, phonics and a great deal of conversation. Children are asked what they think, and then given time to answer — which is rarer, and harder, than it sounds.",
    media: (
      <RevealImage id="hp-11" parallax={6} className="aspect-[21/9] w-full rounded-xl bg-putty" sizes="(max-width: 768px) 92vw, 64vw" />
    ),
  },
  {
    n: "04",
    dot: "bg-blue",
    num: "text-[#2c5686]",
    title: "Move & play",
    body: "Running, climbing, balancing, taking turns. Gross motor development and friendship happen in the same twenty minutes, which is efficient of them.",
  },
  {
    n: "05",
    dot: "bg-peach",
    num: "text-plum",
    title: "Create & express",
    body: "Paint, paper, glue, music, dressing up. Some of it goes home; some of it goes on the wall. The point is never the finished object — it is the child deciding what to make.",
    media: (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {(["hp-13", "lr-10", "hp-20"] as PhotoId[]).map((id, i) => (
          <RevealImage
            key={id}
            id={id}
            parallax={5}
            delay={i * 0.07}
            className="aspect-square w-full rounded-xl bg-putty"
            sizes="(max-width: 640px) 46vw, 21vw"
          />
        ))}
      </div>
    ),
  },
  {
    n: "06",
    dot: "bg-plum",
    num: "text-plum",
    title: "Reflect & connect",
    body: "A song, a tidy-up, a quick account of the day. Children go home having explored, shared and discovered something new — and usually wanting to tell you about the one thing you least expect.",
  },
];

export default function DayAtCanvasPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Life at Canvas", "/life-at-canvas"], ["A Day at Canvas"]]} />

      <section className="bg-cream px-6 pt-10 pb-12 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Reveal as="div" y={14} className="mb-6 eyebrow text-[#667080]">
            A day at Canvas
          </Reveal>
          <SplitHeading
            as="h1"
            lines={["A little glimpse", "into a big day."]}
            className="mb-7 max-w-[20ch] font-serif text-[clamp(2.3rem,5vw,4.375rem)] leading-[1.05] font-light tracking-[-0.028em] text-ink"
          />
          <Reveal delay={0.15}>
            <p className="m-0 max-w-[60ch] font-sans text-[1.09rem] leading-[1.65] text-body md:text-[1.25rem]">
              Parents often ask what their child actually does all morning. This is the
              shape of it — the same rhythm most days, which is exactly why young
              children settle into it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The timeline: a hairline rule down the left with a coloured dot per
          step, exactly as drawn. */}
      <section className="bg-cream px-6 pb-14 md:px-14">
        <div className="mx-auto w-full max-w-[70rem]">
          <div className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[4.75rem_1fr]">
            {STEPS.map((s, i) => (
              <div key={s.n} className="contents">
                <div className="relative border-r border-line-warm pt-[2.125rem]">
                  <Reveal delay={0.05} y={0}>
                    <span
                      className={`absolute top-10 -right-[7px] h-[13px] w-[13px] rounded-full border-[3px] border-cream ${s.dot}`}
                    />
                    <span className={`block pr-4 text-right font-mono text-[0.875rem] leading-none md:pr-[1.625rem] ${s.num}`}>
                      {s.n}
                    </span>
                  </Reveal>
                </div>
                <div className={`pt-[2.125rem] pl-6 md:pl-10 ${i === STEPS.length - 1 ? "pb-2.5" : "pb-12"}`}>
                  <Reveal>
                    <h2 className="mb-3 font-serif text-[1.6rem] leading-[1.15] text-ink md:text-[2.125rem]">
                      {s.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <p className={`max-w-[62ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem] ${s.media ? "mb-[1.375rem]" : "m-0"}`}>
                      {s.body}
                    </p>
                  </Reveal>
                  {s.media}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand tone="blue" title="Come on an ordinary day. That is when a school tells you the truth.">
        <Button href="/admissions#visit" variant="primary" size="lg" magnetic>
          Book a School Visit
        </Button>
      </ClosingBand>
    </main>
  );
}
