import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Life at Canvas — Photos & Videos | Canvas International Pre-School CHB",
  description:
    "Childhood, as it happens: one place for every photograph and video from Canvas CHB Jodhpur — classroom, creativity, celebrations, trips and events.",
  alternates: { canonical: "/life-at-canvas" },
};

const FILTERS = ["All", "Classroom", "Creativity", "Celebrations", "Trips", "Sports & Movement", "Events", "Video"];

const TILES: (
  | { kind: "photo"; photo: PhotoId; label?: string; video?: boolean; className: string; sizes: string }
  | { kind: "colour"; bg: string; ink: string; label: string; className: string }
)[] = [
  { kind: "photo", photo: "hp-26", label: "Classroom", className: "md:col-span-2 md:row-span-2", sizes: "(max-width: 768px) 92vw, 46vw" },
  { kind: "photo", photo: "hp-13", className: "", sizes: "(max-width: 768px) 46vw, 23vw" },
  { kind: "photo", photo: "hp-24", label: "Celebrations", className: "md:row-span-2", sizes: "(max-width: 768px) 46vw, 23vw" },
  { kind: "colour", bg: "bg-gold", ink: "text-gold-ink", label: "Green Day", className: "" },
  { kind: "photo", photo: "hp-9", label: "Trips", className: "md:col-span-2", sizes: "(max-width: 768px) 92vw, 46vw" },
  { kind: "photo", photo: "hp-14", video: true, className: "", sizes: "(max-width: 768px) 46vw, 23vw" },
  { kind: "photo", photo: "hp-8", className: "", sizes: "(max-width: 768px) 46vw, 23vw" },
  { kind: "photo", photo: "hp-20", label: "Creativity", className: "md:col-span-2", sizes: "(max-width: 768px) 92vw, 46vw" },
  { kind: "colour", bg: "bg-green", ink: "text-green-ink", label: "Moon Day", className: "" },
  { kind: "photo", photo: "hp-cta", className: "", sizes: "(max-width: 768px) 46vw, 23vw" },
];

export default function LifeAtCanvasPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Life at Canvas"]]} />

      <section className="bg-cream px-6 pt-10 pb-8 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Reveal as="div" y={14} className="mb-6 eyebrow text-[#667080]">
            Life at Canvas
          </Reveal>
          <div className="mb-9 flex flex-wrap items-end gap-9">
            <SplitHeading
              as="h1"
              lines={["Childhood, as it happens."]}
              className="max-w-[18ch] flex-1 basis-[32rem] font-serif text-[clamp(2.2rem,4.7vw,4.25rem)] leading-[1.05] font-light tracking-[-0.028em] text-ink"
            />
            <Reveal delay={0.12} className="flex-1 basis-[20rem]">
              <p className="m-0 max-w-[44ch] font-sans text-[1rem] leading-[1.7] text-body md:text-[1.09rem]">
                One place for every photograph and video, instead of three separate
                areas parents have to hunt through.
              </p>
            </Reveal>
          </div>

          {/* Category filters — presentational until the CMS wires real
              collections behind them. */}
          <Reveal delay={0.15} className="flex flex-wrap gap-2 pb-2">
            {FILTERS.map((f, i) => (
              <button
                key={f}
                type="button"
                aria-pressed={i === 0}
                className={`cursor-pointer rounded-full px-[1.125rem] py-3 font-sans text-[0.875rem] leading-none font-medium transition-colors ${
                  i === 0
                    ? "border border-plum bg-plum text-cream"
                    : "border border-line-tan bg-cream text-[#44505e] hover:border-rust hover:bg-sand"
                }`}
              >
                {f}
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-cream px-6 pb-14 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <div className="grid auto-rows-[12.5rem] grid-cols-2 gap-3.5 md:grid-cols-4">
            {TILES.map((t, i) =>
              t.kind === "colour" ? (
                <Reveal key={i} delay={i * 0.04} className={t.className}>
                  <div className={`flex h-full items-end rounded-[0.875rem] p-[1.125rem] ${t.bg}`}>
                    <span className={`font-serif text-[1.31rem] leading-[1.15] ${t.ink}`}>{t.label}</span>
                  </div>
                </Reveal>
              ) : (
                <Reveal key={i} delay={i * 0.04} className={`relative ${t.className}`}>
                  <div className="group relative h-full overflow-hidden rounded-[0.875rem] bg-putty">
                    <RevealImage
                      id={t.photo}
                      parallax={6}
                      fill
                      imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      sizes={t.sizes}
                    />
                    {t.label && (
                      <span className="pointer-events-none absolute bottom-[1.125rem] left-[1.125rem] z-1 rounded bg-cream/93 px-[9px] py-[7px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.1em] text-ink uppercase">
                        {t.label}
                      </span>
                    )}
                    {t.video && (
                      <span
                        aria-label="Video"
                        className="pointer-events-none absolute top-3.5 right-3.5 z-1 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-cream/93 font-sans text-[0.94rem] text-ink"
                      >
                        ▶
                      </span>
                    )}
                  </div>
                </Reveal>
              ),
            )}
          </div>

          <div className="mt-[1.625rem] flex flex-wrap items-center gap-5">
            <Reveal>
              <button
                type="button"
                className="cursor-pointer rounded-lg border border-line-tan bg-cream px-6 py-4 font-sans text-[0.94rem] leading-none font-medium text-plum transition-colors hover:border-rust hover:bg-sand"
              >
                See More Moments
              </button>
            </Reveal>
            <Reveal delay={0.08} className="flex-1 basis-[26rem]">
              <p className="m-0 font-sans text-[0.875rem] leading-[1.62] text-muted">
                Twelve items load first, then more on demand. Every gallery image
                needs a parental photo-consent record before publication — the CMS
                field ships before the launch.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
