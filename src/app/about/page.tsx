import type { Metadata } from "next";
import { PageHero, Section } from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";

export const metadata: Metadata = {
  title: "About Canvas | Canvas International Pre-School CHB Jodhpur",
  description:
    "Canvas was founded on the belief that early education should create space for every child's imagination. Our mission, vision and place in Chopasni, Jodhpur.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    label: "Our vision",
    body: "Children who leave Canvas happy, independent, courageous and ready for the next phase of learning — not because they were pushed early, but because they were ready.",
  },
  {
    label: "Our culture",
    body: "Warm, unhurried and attentive. Staff are supported with training, because the quality of a preschool is the quality of the adults in the room.",
  },
  {
    label: "Our place",
    body: "A neighbourhood school in Chopasni Housing Board, part of the wider Canvas International Pre-School network, run by people your family will get to know by name.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        tone="plum"
        disc="dark"
        eyebrow="About Canvas"
        lines={["A blank canvas for", "every child's imagination."]}
        intro="Every child sees the world differently. Canvas was founded on the belief that early education should create space for children to explore those differences rather than asking every child to learn in exactly the same way."
        className="pt-[8.5rem] md:pt-[10rem]"
      />

      <Section>
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[4.375rem]">
          <div>
            <SplitHeading
              lines={["Every child is unique."]}
              className="mb-[1.625rem] max-w-[20ch] font-serif text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.12] font-light tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.08}>
              <p className="mb-5 max-w-[62ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem]">
                We want children to experience learning with curiosity, confidence and
                joy — to sing, move, create, communicate, form friendships and
                gradually discover who they are.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mb-5 max-w-[62ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem]">
                That belief has a practical consequence. It means noticing that one
                child needs a week of watching from the edge before joining in, and
                another needs to be given a job to do. It means a teacher knowing which
                child is worried about the slide, and which one will talk all through
                story time unless she is sitting at the front.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mb-9 max-w-[62ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.125rem]">
                Individuality is easy to put in a brochure and hard to run a room by.
                It is the standard we hold ourselves to.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <blockquote className="border-l-[3px] border-gold py-1.5 pl-[1.625rem]">
                <p className="mb-3 max-w-[32ch] font-serif text-[1.4rem] leading-[1.42] font-light italic text-ink md:text-[1.75rem]">
                  “Our mission is to support the development of each child through
                  engaging activities, creative exploration and personalised
                  attention.”
                </p>
                <footer className="font-sans text-[0.9rem] font-medium text-muted">
                  Khushboo Gupta, Principal
                </footer>
              </blockquote>
            </Reveal>
          </div>

          <div className="grid gap-4">
            <RevealImage
              id="hp-16"
              parallax={6}
              className="aspect-4/3 w-full rounded-[0.875rem] bg-putty"
              sizes="(max-width: 1024px) 92vw, 40vw"
            />
            <div className="grid grid-cols-2 gap-4">
              <RevealImage
                id="hp-26"
                parallax={5}
                delay={0.1}
                className="aspect-square w-full rounded-[0.875rem] bg-putty"
                sizes="(max-width: 1024px) 46vw, 20vw"
              />
              <Reveal delay={0.15}>
                <div className="flex aspect-square items-center justify-center rounded-[0.875rem] bg-gold p-5 text-center">
                  <span className="font-hand text-[1.4rem] leading-[1.25] font-medium text-gold-ink md:text-[1.625rem]">
                    every child
                    <br />
                    starts with
                    <br />
                    their own canvas
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      <Section bg="bg-sand" className="md:py-[5.625rem]">
        <Stagger className="grid gap-11 md:grid-cols-3" stagger={0.12}>
          {PILLARS.map((p) => (
            <StaggerItem key={p.label}>
              <div className="mb-[1.125rem] eyebrow text-[#7a8290]">{p.label}</div>
              <p className="m-0 font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.09rem]">
                {p.body}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </main>
  );
}
