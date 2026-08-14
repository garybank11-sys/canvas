import type { Metadata } from "next";
import Link from "next/link";
import { AmberNote, Breadcrumbs, ClosingBand, PageHero, Section } from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Facilities | Canvas International Pre-School CHB Jodhpur",
  description:
    "The physical environment at Canvas CHB Jodhpur — learning spaces, creative area, reading corner and outdoor space — shown in photographs, not icon cards.",
  alternates: { canonical: "/facilities" },
};

const TILES: { photo: PhotoId; label: string; className: string; sizes: string }[] = [
  { photo: "hp-16", label: "Learning space", className: "md:col-span-4 md:row-span-2", sizes: "(max-width: 768px) 92vw, 62vw" },
  { photo: "hp-17", label: "Creative area", className: "md:col-span-2", sizes: "(max-width: 768px) 92vw, 31vw" },
  { photo: "hp-18", label: "Reading corner", className: "md:col-span-2", sizes: "(max-width: 768px) 92vw, 31vw" },
  { photo: "hp-19", label: "Outdoor & movement", className: "md:col-span-3", sizes: "(max-width: 768px) 92vw, 46vw" },
  { photo: "hp-20", label: "Children's work on display", className: "md:col-span-3", sizes: "(max-width: 768px) 92vw, 46vw" },
];

const SERVICES = [
  {
    title: "Transport",
    body: "Van and auto arrangements are available for families who need them.",
    amber: "Routes and charges to confirm",
  },
  { title: "Sports training", body: "Structured movement and sport as part of the regular programme." },
  { title: "Summer camps", body: "Creative opportunities across areas such as art, music and sport." },
  { title: "Motor development", body: "Gross and fine motor activities built into the week." },
  { title: "Field trips", body: "Annual trips beyond the classroom." },
  {
    title: "Phonics",
    body: "Regular phonics lessons supporting early literacy.",
    link: { label: "See how we teach it →", href: "/approach" },
  },
];

export default function FacilitiesPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Learning", "/approach"], ["Facilities"]]} />

      <PageHero
        tone="light"
        eyebrow="Our environment"
        lines={["Spaces made for", "little explorers."]}
        intro="Our spaces are designed around the way young children actually learn: through movement, play, conversation and hands-on exploration. Rooms a child can move around in without asking permission for every step."
        className="pt-16 md:pb-16"
      />

      <section className="bg-cream px-6 pb-20 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <div className="grid auto-rows-[11.25rem] grid-cols-1 gap-4 md:grid-cols-6">
            {TILES.map((t, i) => (
              <Reveal key={t.label} delay={i * 0.06} className={`relative ${t.className}`}>
                <div className="group relative flex h-full items-end overflow-hidden rounded-2xl bg-putty p-5">
                  <RevealImage
                    id={t.photo}
                    parallax={7}
                    fill
                    imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    sizes={t.sizes}
                  />
                  <span className="pointer-events-none relative z-1 rounded bg-cream/93 px-2.5 py-2 font-sans text-[0.72rem] leading-none font-medium tracking-[0.1em] text-ink uppercase">
                    {t.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <AmberNote tag="Not claimed" className="mt-6">
            No CCTV, no room counts, no square footage, no &ldquo;state-of-the-art&rdquo;. The
            captions above name what each space is for and let the photograph do the
            rest. If the school wants specifics stated, send them and we will add
            them.
          </AmberNote>
        </div>
      </section>

      <Section bg="bg-blue" className="md:py-20">
        <Reveal as="div" className="mb-6 eyebrow text-blue-dark">
          Experiences &amp; services
        </Reveal>
        <SplitHeading
          lines={["What the school provides", "beyond the rooms."]}
          className="mb-4 max-w-[22ch] font-serif text-[clamp(1.8rem,3.4vw,2.75rem)] leading-[1.1] font-light tracking-[-0.02em] text-blue-ink"
        />
        <Reveal delay={0.1}>
          <p className="mb-10 max-w-[60ch] font-sans text-[1.03rem] leading-[1.7] text-blue-dark">
            These used to sit on the facilities page as though a phonics lesson were
            a piece of furniture. They belong here, or on Learning.
          </p>
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {SERVICES.map((s) => (
            <StaggerItem key={s.title} className="rounded-[0.875rem] bg-cream px-[1.875rem] py-7">
              <h3 className="mb-2.5 font-serif text-[1.31rem] leading-[1.18] text-ink md:text-[1.5rem]">
                {s.title}
              </h3>
              <p className={`font-sans text-[0.94rem] leading-[1.68] text-body ${s.amber || s.link ? "mb-3" : "m-0"}`}>
                {s.body}
              </p>
              {s.amber && (
                <span className="inline-block rounded-md border border-gold-line bg-gold-soft px-2.5 py-2 font-sans text-[0.845rem] leading-[1.5] text-gold-ink">
                  {s.amber}
                </span>
              )}
              {s.link && (
                <Link href={s.link.href} className="font-sans text-[0.9rem] font-medium text-plum hover:underline">
                  {s.link.label}
                </Link>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <ClosingBand tone="plum" title="Photographs are useful. Standing in the room is better.">
        <Button href="/admissions#visit" variant="gold" size="lg" magnetic>
          Plan Your Visit
        </Button>
      </ClosingBand>
    </main>
  );
}
