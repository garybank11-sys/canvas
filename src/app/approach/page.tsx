import type { Metadata } from "next";
import {
  AmberNote,
  Breadcrumbs,
  ClosingBand,
  DefinitionRow,
  PageHero,
  Section,
} from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button, { ArrowLink } from "@/components/ui/Button";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Our Approach | Canvas International Pre-School CHB Jodhpur",
  description:
    "How little minds learn at Canvas: play, movement, conversation, stories, phonics and hands-on making, with PSED at the heart of it.",
  alternates: { canonical: "/approach" },
};

const WAYS = [
  {
    dot: "bg-peach",
    title: "Personal, social & emotional",
    body: "Confidence, independence, friendships, cooperation, recognising feelings and beginning to manage them. This is the heart of our approach, not an add-on to it.",
    looks: "settling in at the door, sharing a tray of blocks, naming a feeling instead of hitting.",
  },
  {
    dot: "bg-gold",
    title: "Communication & language",
    body: "Listening, speaking, vocabulary and the confidence to express an idea out loud. Children talk far more than they are talked at.",
    looks: "story time, songs and rhymes, describing what you built and why.",
  },
  {
    dot: "bg-green",
    title: "Physical development",
    body: "Gross and fine motor development, coordination and control. Sports training and movement sessions sit alongside the small, fiddly work that builds a writing hand.",
    looks: "climbing and balancing, threading, tearing paper, using scissors.",
  },
  {
    dot: "bg-blue",
    title: "Early literacy",
    body: "Stories, sound awareness and phonics lessons. We start with hearing sounds and loving books, long before children are asked to produce letters neatly.",
    looks: "phonics sessions, retelling a story, spotting the first sound in your own name.",
  },
  {
    dot: "bg-[#c9a2b0]",
    title: "Creative expression",
    body: "Art, music, movement and imaginative play. Different children reach for different materials to say the same thing, and all of those routes count.",
    looks: "painting, dancing, dressing up, making something nobody asked for.",
  },
  {
    dot: "bg-[#c9c095]",
    title: "Understanding the world",
    body: "Noticing, questioning and going to look. Annual field trips take children out of the classroom to meet the things they have been hearing about.",
    looks: "field trips, festivals and celebrations, wondering aloud why something happened.",
  },
];

const STRANDS = [
  { title: "Personal", body: "Confidence, independence and a growing sense of self." },
  { title: "Social", body: "Friendships, cooperation, communication and belonging." },
  { title: "Emotional", body: "Recognising feelings, expressing emotions and developing self-regulation." },
  { title: "Development", body: "Physical, communication, language and wider developmental experiences, brought together." },
];

const BEYOND: { photo: PhotoId; title: string; body: string }[] = [
  { photo: "hp-22", title: "Creative expression", body: "Art, music, dance and imaginative experiences across the week." },
  { photo: "hp-12", title: "Active bodies", body: "Sports training, movement and the gross and fine motor work that underpins it." },
  { photo: "hp-9", title: "Learning beyond school", body: "Annual field trips that turn a topic into something children have actually seen." },
];

const BEYOND_TEXT = [
  { title: "Curious minds", body: "Phonics and language-rich sessions that give children the words for what they notice." },
  { title: "Seasonal experiences", body: "Summer camps with creative opportunities across art, music and sport." },
  { title: "Friendships & confidence", body: "Group experiences designed so that every child has someone to sit with." },
];

export default function ApproachPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Learning"]]} />

      <section className="bg-sand px-6 pt-16 pb-[4.75rem] md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Reveal as="div" y={14} className="mb-6 eyebrow text-[#75624d]">
            Our approach
          </Reveal>
          <SplitHeading
            lines={["How little minds", "learn at Canvas."]}
            className="mb-8 max-w-[24ch] font-serif text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.04] font-light tracking-[-0.028em] text-ink"
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[3.75rem]">
            <Reveal delay={0.12}>
              <p className="m-0 font-sans text-[1.13rem] leading-[1.62] text-body md:text-[1.31rem]">
                Early learning is much more than preparation for the next classroom.
                Before a child reads fluently or counts confidently, they are learning
                to trust an adult who isn&apos;t their parent, to ask for what they
                need, to wait, to try again, to hold a pencil, to belong to a group.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="m-0 font-sans text-[1rem] leading-[1.72] text-muted md:text-[1.09rem]">
                Those are the things we build first, because everything academic rests
                on them. What follows is how we think about a child&apos;s development,
                and what it looks like in the ordinary business of a school day.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <DefinitionRow question="What approach does Canvas International Pre-School Jodhpur use?">
        Canvas CHB Jodhpur focuses on Personal, Social and Emotional Development
        alongside communication, language, physical development and activity-led
        early learning. Children learn through play, movement, conversation, stories,
        phonics and hands-on making, with individual attention to each child&apos;s
        stage rather than a single pace for the whole group.
      </DefinitionRow>

      <Section className="md:py-24">
        <SplitHeading
          lines={["Six ways a child grows here."]}
          className="mb-3.5 font-serif text-[clamp(1.9rem,3.7vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
        />
        <Reveal delay={0.1}>
          <p className="mb-11 max-w-[64ch] font-sans text-[1.06rem] leading-[1.7] text-muted">
            These are the areas we watch, plan for and talk to parents about. They
            overlap constantly — a story session is language, listening, imagination
            and sitting-together-nicely all at once.
          </p>
        </Reveal>

        <Stagger className="grid gap-0.5 overflow-hidden rounded-2xl border border-line-warm bg-line-warm sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {WAYS.map((w) => (
            <StaggerItem key={w.title} className="bg-cream px-9 pt-[2.375rem] pb-[2.625rem]">
              <span className={`mb-[1.375rem] block h-[38px] w-[38px] rounded-full ${w.dot}`} />
              <h3 className="mb-3 font-serif text-[1.5rem] leading-[1.18] text-ink md:text-[1.69rem]">
                {w.title}
              </h3>
              <p className="mb-4 font-sans text-[0.97rem] leading-[1.68] text-body">{w.body}</p>
              <p className="m-0 font-sans text-[0.875rem] leading-[1.6] text-muted">
                <em>Looks like:</em> {w.looks}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <AmberNote tag="Note for the school" className="mt-[1.625rem]">
          These six headings describe how the website explains your practice to
          parents. They are not presented as an accredited curriculum framework. If
          Canvas follows a named framework, tell us and we will state it properly —
          including who accredits it.
        </AmberNote>
      </Section>

      <Section bg="bg-ink" className="md:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal as="div" className="mb-[1.375rem] eyebrow text-gold">
              PSED at Canvas
            </Reveal>
            <SplitHeading
              lines={["The part that decides", "whether the rest works."]}
              className="mb-6 font-serif text-[clamp(1.9rem,3.7vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-cream"
            />
            <Reveal delay={0.1}>
              <p className="mb-5 max-w-[54ch] font-sans text-[1.03rem] leading-[1.72] text-cream/80 md:text-[1.125rem]">
                A child who feels safe will try something difficult. A child who can
                ask for help will get it. A child who has a friend will want to come
                back tomorrow. Personal, social and emotional development is not the
                soft part of early years — it is the load-bearing part.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mb-8 max-w-[54ch] font-sans text-[0.97rem] leading-[1.72] text-cream/62 md:text-[1.03rem]">
                Every child is different, and we plan for the individual child rather
                than expecting one pace from a whole room.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <ArrowLink href="/learning/psed" tone="cream">
                Read the PSED page
              </ArrowLink>
            </Reveal>
          </div>

          <Stagger className="grid gap-0.5 overflow-hidden rounded-[0.875rem] bg-cream/16" stagger={0.09}>
            {STRANDS.map((s) => (
              <StaggerItem key={s.title} className="bg-ink px-[1.875rem] py-[1.625rem]">
                <h3 className="mb-2 font-sans text-[1.06rem] leading-[1.2] font-medium text-gold">
                  {s.title}
                </h3>
                <p className="m-0 font-sans text-[0.94rem] leading-[1.65] text-cream/72">{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section className="md:py-24">
        <SplitHeading
          lines={["Beyond the classroom."]}
          className="mb-3.5 font-serif text-[clamp(1.9rem,3.7vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
        />
        <Reveal delay={0.1}>
          <p className="mb-10 max-w-[60ch] font-sans text-[1.06rem] leading-[1.7] text-muted">
            The enrichment Canvas CHB Jodhpur already runs, described plainly.
            Nothing on this list is aspirational.
          </p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BEYOND.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="overflow-hidden rounded-[0.875rem] border border-line-warm">
                <RevealImage
                  id={b.photo}
                  parallax={5}
                  className="aspect-16/10 w-full bg-putty"
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                />
                <div className="px-[1.625rem] pt-6 pb-7">
                  <h3 className="mb-2.5 font-serif text-[1.44rem] leading-[1.2] text-ink">{b.title}</h3>
                  <p className="m-0 font-sans text-[0.94rem] leading-[1.65] text-body">{b.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
          {BEYOND_TEXT.map((b, i) => (
            <Reveal key={b.title} delay={0.24 + i * 0.08}>
              <div className="h-full rounded-[0.875rem] border border-line-warm bg-sand px-7 py-[1.625rem]">
                <h3 className="mb-2.5 font-serif text-[1.44rem] leading-[1.2] text-ink">{b.title}</h3>
                <p className="m-0 font-sans text-[0.94rem] leading-[1.65] text-body">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ClosingBand tone="sand" title="The best way to understand any of this is to watch it happen.">
        <Button href="/admissions#visit" variant="primary" size="lg" magnetic>
          Plan Your Visit
        </Button>
        <Button href="/life-at-canvas/a-day-at-canvas" variant="secondary" size="lg">
          See A Day at Canvas
        </Button>
      </ClosingBand>
    </main>
  );
}
