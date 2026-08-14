import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, PageHero } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import RevealImage from "@/components/motion/RevealImage";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Activities & Enrichment | Canvas International Pre-School CHB Jodhpur",
  description:
    "Beyond the classroom at Canvas CHB Jodhpur: creative expression, sport and movement, phonics, field trips and summer camps. Nothing aspirational — everything listed already runs.",
  alternates: { canonical: "/activities" },
};

const ROWS: {
  photo: PhotoId;
  title: string;
  body: string;
  note?: string;
  amberNote?: string;
  link?: { label: string; href: string };
  sand?: boolean;
}[] = [
  {
    photo: "hp-22",
    title: "Creative expression",
    body: "Art, music, dance and imaginative experiences. Children who cannot yet explain an idea in words can very often show it in paint, and it matters that a school gives them that option.",
    note: "Runs through the week, and expands during summer camps.",
  },
  {
    photo: "hp-12",
    title: "Active bodies",
    body: "Sports training and movement, plus the gross and fine motor work that sits underneath it. Big movements come first: a child needs shoulder and arm control before a pencil grip is any use to them.",
    note: "Sports training and gross and fine motor activities are part of the regular programme.",
  },
  {
    photo: "hp-7",
    title: "Curious minds",
    body: "Phonics lessons and language-rich sessions that give children the words for what they are noticing. Questions are treated as the point of the exercise rather than an interruption to it.",
    note: "Phonics is a regular part of the week.",
  },
  {
    photo: "hp-9",
    title: "Learning beyond school",
    body: "Annual field trips that turn a topic into something children have actually stood in front of. A trip is also a lesson in being out in the world in a group, which is harder and more valuable than it looks.",
    note: "Annual field trips. Destinations vary each year.",
  },
  {
    photo: "hp-25",
    title: "Seasonal experiences",
    body: "Summer camps with creative opportunities across areas such as art, music and sport. A gentler, less structured version of the school day, which suits some children enormously.",
    amberNote: "Dates, ages and fees for summer camp to be confirmed.",
  },
  {
    photo: "hp-11",
    title: "Friendships & confidence",
    body: "Not a timetabled activity, but designed for all the same. Group experiences are arranged so that every child has someone to sit with — which for a lot of parents is the only thing they really want to know.",
    link: { label: "Read how we think about PSED →", href: "/learning/psed" },
    sand: true,
  },
];

export default function ActivitiesPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Learning", "/approach"], ["Activities & Enrichment"]]} />

      <PageHero
        tone="peach"
        eyebrow="Activities & enrichment"
        lines={["Beyond the classroom."]}
        intro="Everything on this page is something Canvas CHB Jodhpur already runs. Nothing here is aspirational, and nothing has been added to make the list look longer."
        className="pt-16"
      />

      <section className="bg-cream px-6 py-20 md:px-14 md:py-20">
        <div className="mx-auto grid w-full max-w-[77.5rem] gap-0.5 overflow-hidden rounded-2xl border border-line-warm bg-line-warm">
          {ROWS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.04}>
              <div className={`grid md:grid-cols-[0.38fr_0.62fr] ${r.sand ? "bg-sand" : "bg-cream"}`}>
                <RevealImage
                  id={r.photo}
                  parallax={5}
                  className="aspect-16/10 w-full bg-putty"
                  sizes="(max-width: 768px) 92vw, 34vw"
                />
                <div className="px-9 py-[2.375rem] md:px-[2.625rem]">
                  <h2 className="mb-3 font-serif text-[1.5rem] leading-[1.15] text-ink md:text-[1.875rem]">
                    {r.title}
                  </h2>
                  <p className="mb-3.5 max-w-[62ch] font-sans text-[1rem] leading-[1.7] text-body md:text-[1.03rem]">
                    {r.body}
                  </p>
                  {r.note && (
                    <p className="m-0 font-sans text-[0.9rem] leading-[1.65] text-muted">{r.note}</p>
                  )}
                  {r.amberNote && (
                    <p className="m-0 inline-block rounded-md border border-gold-line bg-gold-soft px-3 py-2.5 font-sans text-[0.9rem] leading-[1.65] text-gold-ink">
                      {r.amberNote}
                    </p>
                  )}
                  {r.link && (
                    <Link
                      href={r.link.href}
                      className="inline-block border-b-[1.5px] border-line-tan pb-1.5 font-sans text-[0.94rem] font-medium text-plum transition-colors hover:border-plum"
                    >
                      {r.link.label}
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
