import type { Metadata } from "next";
import Link from "next/link";
import { AmberTag, Breadcrumbs } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";

export const metadata: Metadata = {
  title: "Events | Canvas International Pre-School CHB Jodhpur",
  description:
    "What's happening at Canvas — upcoming events, celebrations and academic dates. Events publish from the school's calendar and roll into Past Events automatically.",
  alternates: { canonical: "/events" },
};

const FILTERS = ["Upcoming", "This Month", "Academic Dates", "Celebrations", "Holidays", "Parent Events", "Past Events"];

export default function EventsPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Life at Canvas", "/life-at-canvas"], ["Events"]]} />

      <section className="bg-cream px-6 pt-10 pb-8 md:px-14">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <Reveal as="div" y={14} className="mb-6 eyebrow text-[#667080]">
            Events
          </Reveal>
          <SplitHeading
            as="h1"
            lines={["What's happening at Canvas?"]}
            className="mb-[2.125rem] max-w-[20ch] font-serif text-[clamp(2rem,4.3vw,3.875rem)] leading-[1.06] font-light tracking-[-0.026em] text-ink"
          />
          <Reveal delay={0.12} className="flex flex-wrap gap-2">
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
        <div className="mx-auto grid w-full max-w-[77.5rem] items-start gap-6 lg:grid-cols-[1.6fr_0.4fr]">
          <div className="grid gap-4">
            {/* CMS placeholder rows — the current site's calendar is
                historical, so nothing real is hard-coded here. */}
            <Reveal>
              <div className="grid items-stretch overflow-hidden rounded-[0.875rem] border border-line-warm sm:grid-cols-[7.5rem_1fr] lg:grid-cols-[7.5rem_1fr_12.5rem]">
                <div className="flex flex-col items-center justify-center gap-1 bg-plum py-6 text-cream">
                  <span className="font-serif text-[2.5rem] leading-none">00</span>
                  <span className="font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] text-gold-soft uppercase">
                    Month
                  </span>
                </div>
                <div className="px-[1.875rem] py-[1.625rem]">
                  <span className="mb-3.5 inline-block rounded bg-gold-soft px-2.5 py-1.5 font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
                    Category
                  </span>
                  <h2 className="mb-2.5 font-serif text-[1.44rem] leading-[1.2] text-ink md:text-[1.625rem]">
                    Event title from the CMS
                  </h2>
                  <p className="mb-4 max-w-[56ch] font-sans text-[0.94rem] leading-[1.65] text-body">
                    Two lines of description, written by whoever adds the event. Long
                    enough to tell a parent whether they need to be there.
                  </p>
                  <span className="font-sans text-[0.9rem] font-medium text-plum">Add to calendar</span>
                </div>
                <RevealImage id="hp-23" parallax={5} className="hidden bg-putty lg:block" sizes="12.5rem" />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid items-stretch overflow-hidden rounded-[0.875rem] border border-line-warm sm:grid-cols-[7.5rem_1fr] lg:grid-cols-[7.5rem_1fr_12.5rem]">
                <div className="flex flex-col items-center justify-center gap-1 bg-plum py-6 text-cream">
                  <span className="font-serif text-[2.5rem] leading-none">00</span>
                  <span className="font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] uppercase">
                    Month
                  </span>
                </div>
                <div className="px-[1.875rem] py-[1.625rem]">
                  <span className="mb-3.5 inline-block rounded bg-gold-soft px-2.5 py-1.5 font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
                    Category
                  </span>
                  <h2 className="mb-2.5 font-serif text-[1.44rem] leading-[1.2] text-ink md:text-[1.625rem]">
                    Event title from the CMS
                  </h2>
                  <p className="mb-4 max-w-[56ch] font-sans text-[0.94rem] leading-[1.65] text-body">
                    Events with no image fall back to a colour block, so the row never
                    looks broken.
                  </p>
                  <span className="font-sans text-[0.9rem] font-medium text-plum">Add to calendar</span>
                </div>
                <div className="hidden bg-gold lg:block" />
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-[0.875rem] border border-dashed border-line-tan px-8 py-[2.125rem] text-center">
                <p className="mb-1.5 font-serif text-[1.25rem] leading-[1.3] text-ink">
                  No events published yet.
                </p>
                <p className="m-0 font-sans text-[0.9rem] leading-[1.65] text-muted">
                  The empty state matters — a school website with three expired events
                  looks abandoned. When nothing is scheduled, this points parents at{" "}
                  <Link href="/admissions#visit" className="font-medium text-plum">
                    Book a Visit
                  </Link>{" "}
                  instead.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4">
            <Reveal delay={0.1}>
              <div className="rounded-[0.875rem] border border-line-warm bg-sand p-[1.625rem]">
                <h2 className="mb-3 font-serif text-[1.375rem] leading-[1.2] text-ink">School calendar</h2>
                <p className="mb-[1.125rem] font-sans text-[0.9rem] leading-[1.65] text-body">
                  Term dates, holidays and parent events in one month view, exportable
                  to a phone calendar.
                </p>
                <Link href="/calendar" className="font-sans text-[0.9rem] font-medium text-plum hover:underline">
                  View the School Calendar →
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="rounded-[0.875rem] border border-gold-line bg-gold-soft p-[1.625rem]">
                <div className="mb-3.5">
                  <AmberTag>CMS behaviour</AmberTag>
                </div>
                <p className="m-0 font-sans text-[0.9rem] leading-[1.65] text-gold-ink">
                  Events move to Past Events automatically once the end date passes.
                  Nobody has to remember to tidy the site, which is why the current
                  calendar went stale.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
