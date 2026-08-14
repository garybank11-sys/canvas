import type { Metadata } from "next";
import { AmberNote, Breadcrumbs, DefinitionRow, PageHero } from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Safeguarding | Canvas International Pre-School CHB Jodhpur",
  description:
    "Children's health, safety and wellbeing are paramount at Canvas. How to raise a concern, and how safeguarding responsibility is shared across all staff.",
  alternates: { canonical: "/safeguarding" },
};

const CARDS = [
  {
    title: "Our commitment",
    body: "The health, safety and wellbeing of every child at Canvas comes before anything else on this website. A child who does not feel safe cannot learn, and a parent who does not feel confident cannot leave them with us.",
  },
  {
    title: "Listening to children",
    body: "Young children rarely announce that something is wrong in words. They show it — in how they play, who they sit near, what they suddenly will not do. Staff are asked to notice those changes and to act on them.",
  },
  {
    title: "Staff responsibility",
    body: "Every member of staff shares responsibility for safeguarding, and every member of staff receives training for it. That includes teaching staff, support staff and anyone else who spends time with children during the school day.",
  },
  {
    title: "Working with families",
    body: "Safeguarding works best when school and home talk to each other early and without embarrassment. If something at home is making things harder for your child, telling us helps us support them.",
  },
];

export default function SafeguardingPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Life at Canvas", "/life-at-canvas"], ["Safeguarding"]]} />

      <PageHero
        tone="green"
        eyebrow="Safeguarding"
        lines={["Safe enough to explore.", "Supported enough to grow."]}
        intro="Children's health, safety and wellbeing are paramount at Canvas. Safeguarding is not one person's job here — it is a responsibility every member of staff shares, and is trained for."
        className="pt-16"
      />

      <DefinitionRow question="Who do I speak to if I have a concern about a child?">
        Raise it with any member of Canvas staff, or directly with the principal,
        Mrs Khushboo Gupta, on +91 77376 65414 or canvas.jodhpur@gmail.com. You do
        not need to be certain, and you do not need to have evidence. Tell us, and
        we will take it from there.
      </DefinitionRow>

      <section className="bg-cream px-6 py-20 md:px-14 md:py-[5.5rem]">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Stagger className="grid gap-0.5 overflow-hidden rounded-2xl border border-line-warm bg-line-warm md:grid-cols-2" stagger={0.07}>
            {CARDS.map((c) => (
              <StaggerItem key={c.title} className="bg-cream px-9 py-10">
                <h2 className="mb-3.5 font-serif text-[1.5rem] leading-[1.18] text-ink md:text-[1.75rem]">
                  {c.title}
                </h2>
                <p className="m-0 font-sans text-[1rem] leading-[1.72] text-body md:text-[1.03rem]">{c.body}</p>
              </StaggerItem>
            ))}
            <StaggerItem className="bg-sand px-9 py-10 md:col-span-2">
              <h2 className="mb-3.5 font-serif text-[1.5rem] leading-[1.18] text-ink md:text-[1.75rem]">
                Raising a concern
              </h2>
              <p className="mb-[1.375rem] max-w-[80ch] font-sans text-[1rem] leading-[1.72] text-body md:text-[1.03rem]">
                Concerns can be raised with any member of school staff or with the
                principal. Speak to us in person at drop-off or pick-up, call the
                school office, or write to us — whichever is easiest.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="tel:+917737665414" variant="primary" size="md" magnetic>
                  Call the school office
                </Button>
                <Button href="mailto:canvas.jodhpur@gmail.com" variant="secondary" size="md">
                  Email the principal
                </Button>
              </div>
            </StaggerItem>
          </Stagger>

          <AmberNote className="mt-[1.625rem]">
            Named designated safeguarding lead, the written policy as a downloadable
            PDF, the review date, and any external body a concern can be escalated
            to. We have deliberately not written procedures the school has not
            published — inventing safeguarding process would be the single most
            damaging thing this redesign could do.
          </AmberNote>

          <Reveal delay={0.1} className="mt-10">
            <p className="m-0 text-center font-sans text-[0.9rem] text-muted">
              All appointments at Canvas are subject to the school&apos;s
              safeguarding checks.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
