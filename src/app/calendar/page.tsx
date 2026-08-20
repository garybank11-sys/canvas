import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

export const metadata: Metadata = {
  title: "School Calendar | Canvas International Pre-School CHB Jodhpur",
  description:
    "Term dates, holidays, celebrations and parent events at Canvas CHB Jodhpur in one month view. Real dates to be supplied by the school.",
  alternates: { canonical: "/calendar" },
};

const LEGEND = [
  { swatch: "bg-gold", label: "Celebration" },
  { swatch: "bg-blue", label: "Parent event" },
  { swatch: "bg-green", label: "School activity" },
  { swatch: "bg-peach", label: "Holiday" },
  { swatch: "bg-plum", label: "Academic date" },
];

type Pill = { text: string; bg: string; ink: string };

/** August 2026 exactly as the design lays it out — every pill a CMS placeholder. */
const WEEKS: { day: number; muted?: boolean; weekend?: boolean; today?: boolean; pill?: Pill }[][] = [
  [
    { day: 27, muted: true },
    { day: 28, muted: true },
    { day: 29, muted: true },
    { day: 30, muted: true },
    { day: 31, muted: true },
    { day: 1 },
    { day: 2 },
  ],
  [
    { day: 3, pill: { text: "Academic date · CMS", bg: "bg-plum", ink: "text-cream" } },
    { day: 4 },
    { day: 5, pill: { text: "School activity · CMS", bg: "bg-green", ink: "text-green-ink" } },
    { day: 6 },
    { day: 7 },
    { day: 8 },
    { day: 9, weekend: true },
  ],
  [
    { day: 10 },
    { day: 11 },
    { day: 12, today: true, pill: { text: "Parent event · CMS", bg: "bg-blue", ink: "text-blue-ink" } },
    { day: 13 },
    { day: 14 },
    { day: 15, pill: { text: "Celebration · CMS", bg: "bg-gold", ink: "text-gold-ink" } },
    { day: 16, weekend: true },
  ],
  [
    { day: 17 },
    { day: 18 },
    { day: 19 },
    { day: 20 },
    { day: 21 },
    { day: 22 },
    { day: 23, weekend: true },
  ],
  [
    { day: 24, pill: { text: "Holiday · CMS", bg: "bg-peach", ink: "text-peach-deep" } },
    { day: 25 },
    { day: 26 },
    { day: 27 },
    { day: 28 },
    { day: 29 },
    { day: 30, weekend: true },
  ],
];

export default function CalendarPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Life at Canvas", "/life-at-canvas"], ["Calendar"]]} />

      <section className="bg-cream px-6 pt-10 pb-8 md:px-14">
        <div className="mx-auto flex w-full max-w-[77.5rem] flex-wrap items-end gap-7">
          <div className="flex-1 basis-[26rem]">
            <Reveal as="div" y={14} className="mb-[1.375rem] eyebrow text-[#667080]">
              School calendar
            </Reveal>
            <SplitHeading
              as="h1"
              lines={["Term dates and what's on."]}
              className="m-0 font-serif text-[clamp(1.9rem,3.8vw,3.25rem)] leading-[1.08] font-light tracking-[-0.024em] text-ink"
            />
          </div>
          <Reveal delay={0.12} className="flex flex-wrap items-center gap-3.5 sm:ml-auto">
            <button
              type="button"
              aria-label="Previous month"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line-tan bg-cream font-sans text-[1rem] text-body transition-colors hover:border-rust"
            >
              ←
            </button>
            <span className="min-w-[11rem] text-center font-serif text-[1.5rem] leading-none text-ink">
              August 2026
            </span>
            <button
              type="button"
              aria-label="Next month"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-plum font-sans text-[1rem] text-cream transition-colors hover:bg-plum-deep"
            >
              →
            </button>
            <button
              type="button"
              className="ml-2 cursor-pointer rounded-lg border border-line-tan bg-cream px-[1.125rem] py-3.5 font-sans text-[0.9rem] leading-none font-medium text-plum transition-colors hover:border-rust hover:bg-sand"
            >
              Subscribe to calendar
            </button>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream px-6 pb-14 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Reveal className="mb-6 flex flex-wrap gap-5">
            {LEGEND.map((l) => (
              <span key={l.label} className="flex items-center gap-2 font-sans text-[0.875rem] leading-none text-body">
                <span className={`h-[11px] w-[11px] rounded-[3px] ${l.swatch}`} />
                {l.label}
              </span>
            ))}
          </Reveal>

          <Reveal delay={0.08}>
            {/* Wide month grid scrolls inside its own container on phones. */}
            <div className="overflow-x-auto rounded-[0.875rem] border border-line-warm">
              <div className="grid min-w-[52rem] grid-cols-7 gap-px bg-line-warm">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                  <div
                    key={d}
                    className="bg-sand px-4 py-3.5 font-sans text-[0.75rem] leading-none font-medium tracking-[0.1em] text-muted uppercase"
                  >
                    {d}
                  </div>
                ))}
                {WEEKS.flat().map((cell, i) => (
                  <div
                    key={i}
                    // Adjacent-month cells recede via their ground, not via a
                    // washed-out numeral — #a3a9b0 date text was only 2.3:1.
                    className={`min-h-[7.375rem] px-3.5 py-3 ${
                      cell.muted ? "bg-shell" : cell.weekend ? "bg-sand" : "bg-cream"
                    } ${cell.today ? "outline-2 -outline-offset-2 outline-plum" : ""}`}
                  >
                    <span
                      className={`font-sans text-[0.94rem] leading-none ${
                        cell.today
                          ? "font-medium text-plum"
                          : cell.muted
                            ? "text-[#626b79]"
                            : cell.weekend
                              ? "text-muted"
                              : "text-ink"
                      }`}
                    >
                      {cell.day}
                      {cell.today ? " · today" : ""}
                    </span>
                    {cell.pill && (
                      <div
                        className={`mt-2 rounded-[5px] px-2 py-[7px] font-sans text-[0.78rem] leading-[1.3] font-medium ${cell.pill.bg} ${cell.pill.ink}`}
                      >
                        {cell.pill.text}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-5 mb-0 rounded-[0.625rem] border border-gold-line bg-gold-soft px-5 py-4 font-sans text-[0.9rem] leading-[1.65] text-gold-ink">
              Every entry shown is a CMS placeholder. Real term dates, holidays and
              celebrations to be supplied by the school — this is deliberately not
              populated with the 2024–25 dates from the current site.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
