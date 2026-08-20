import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

/* ------------------------------------------------------------------ */
/* Breadcrumbs — the sand strip under the header on every subpage      */
/* ------------------------------------------------------------------ */

const SITE = "https://canvasjodhpur.example";

export function Breadcrumbs({
  trail,
}: {
  /** [["Home","/"], ["Admissions"]] — last item has no href. */
  trail: [label: string, href?: string][];
}) {
  // The design system specifies breadcrumbs mirror the URL and emit
  // BreadcrumbList JSON-LD.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([label, href], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: label,
      ...(href ? { item: `${SITE}${href}` } : {}),
    })),
  };

  return (
    <div className="border-b border-line bg-sand px-6 pt-[7.5rem] pb-5 md:px-14">
      <script
        type="application/ld+json"
        // Static trail defined per page — no user input reaches this string.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[77.5rem] flex-wrap gap-[9px] font-sans text-[0.81rem] leading-none text-muted"
      >
        {trail.map(([label, href], i) => (
          <span key={label} className="flex gap-[9px]">
            {i > 0 && <span aria-hidden>/</span>}
            {href ? (
              <Link href={href} className="text-muted transition-colors hover:text-plum">
                {label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {label}
              </span>
            )}
          </span>
        ))}
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PageHero — the big intro band, in every tonal variant the design uses */
/* ------------------------------------------------------------------ */

const TONES = {
  light: { bg: "bg-cream", eyebrow: "text-[#667080]", title: "text-ink", body: "text-body" },
  sand: { bg: "bg-sand", eyebrow: "text-[#667080]", title: "text-ink", body: "text-body" },
  plum: { bg: "bg-plum", eyebrow: "text-gold-soft", title: "text-cream", body: "text-cream/82" },
  ink: { bg: "bg-ink", eyebrow: "text-gold", title: "text-cream", body: "text-cream/82" },
  /* Rebrand: hero bands stay within yellow / magenta / ink / cream, so the
     old accent-ground keys remap rather than forcing edits on every page. */
  green: { bg: "bg-gold", eyebrow: "text-gold-deep", title: "text-ink", body: "text-ink-soft" },
  peach: { bg: "bg-gold", eyebrow: "text-gold-deep", title: "text-ink", body: "text-ink-soft" },
  blue: { bg: "bg-plum", eyebrow: "text-gold-soft", title: "text-cream", body: "text-cream/85" },
} as const;

export type HeroTone = keyof typeof TONES;

export function PageHero({
  tone = "light",
  eyebrow,
  lines,
  children,
  intro,
  className,
  /** Optional decorative disc, as on /about and /admissions. */
  disc,
}: {
  tone?: HeroTone;
  eyebrow: string;
  lines: ReactNode[];
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
  disc?: "dark" | "light";
}) {
  const t = TONES[tone];
  return (
    <section className={`relative overflow-hidden ${t.bg} px-6 py-12 md:px-14 md:py-[4rem] ${className ?? ""}`}>
      {disc && (
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-[8.75rem] -right-[7.5rem] h-[28.75rem] w-[28.75rem] rounded-full ${
            disc === "dark" ? "bg-[#c30069]" : "bg-[#fdf6e3]"
          }`}
        />
      )}
      <div className="relative mx-auto w-full max-w-[77.5rem]">
        <Reveal as="div" y={14} className={`mb-6 eyebrow ${t.eyebrow}`}>
          {eyebrow}
        </Reveal>
        {/* This is the page's main title, so it must be the h1 — SplitHeading
            defaults to h2, which left every inner page without one. */}
        <SplitHeading
          as="h1"
          lines={lines}
          className={`mb-7 max-w-[22ch] font-serif text-[clamp(2.3rem,5vw,4.125rem)] leading-[1.06] font-light tracking-[-0.026em] ${t.title}`}
        />
        {intro && (
          <Reveal delay={0.15}>
            <p className={`max-w-[60ch] font-sans text-[1.06rem] leading-[1.66] md:text-[1.19rem] ${t.body}`}>
              {intro}
            </p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* DefinitionRow — the compact question/answer band used for AEO        */
/* ------------------------------------------------------------------ */

export function DefinitionRow({ question, children }: { question: string; children: ReactNode }) {
  return (
    <section className="border-b border-line bg-cream px-6 py-8 md:px-14">
      <Reveal className="mx-auto grid w-full max-w-[77.5rem] items-start gap-6 md:grid-cols-[0.72fr_1.28fr] md:gap-12">
        <h2 className="m-0 font-sans text-[1rem] leading-[1.45] font-medium text-ink">{question}</h2>
        <p className="m-0 max-w-[88ch] font-sans text-[1.09rem] leading-[1.72] text-body">{children}</p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Amber content-status furniture                                       */
/* ------------------------------------------------------------------ */

export function AmberTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block flex-none rounded-[5px] bg-gold px-2.5 py-[7px] font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] text-gold-ink uppercase">
      {children}
    </span>
  );
}

export function AmberNote({
  tag = "To confirm",
  children,
  action,
  className,
}: {
  tag?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={`flex flex-wrap items-center gap-5 rounded-xl border border-gold-line bg-gold-soft px-6 py-[1.375rem] ${className ?? ""}`}
    >
      <AmberTag>{tag}</AmberTag>
      <p className="m-0 flex-1 basis-[26rem] font-sans text-[0.94rem] leading-[1.65] text-gold-ink">{children}</p>
      {action}
    </Reveal>
  );
}

export function CmsChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-[5px] border border-gold-line bg-gold-soft px-2.5 py-2 font-sans text-[0.72rem] leading-none font-medium tracking-[0.12em] text-gold-ink uppercase">
      {children}
    </span>
  );
}

/* Inline amber `[to be confirmed]` emphasis inside body copy */
export function ToConfirm({ children }: { children: ReactNode }) {
  return <strong className="font-medium text-gold-ink">{children}</strong>;
}

/* ------------------------------------------------------------------ */
/* ClosingBand — the full-width colour band that ends most pages        */
/* ------------------------------------------------------------------ */

const BAND_TONES = {
  plum: { bg: "bg-plum", title: "text-cream" },
  sand: { bg: "bg-sand", title: "text-ink" },
  blue: { bg: "bg-gold", title: "text-ink" },
  ink: { bg: "bg-ink", title: "text-cream" },
} as const;

export function ClosingBand({
  tone = "plum",
  title,
  children,
}: {
  tone?: keyof typeof BAND_TONES;
  title: string;
  children: ReactNode;
}) {
  const t = BAND_TONES[tone];
  return (
    <section className={`${t.bg} px-6 py-12 md:px-14`}>
      <div className="mx-auto flex w-full max-w-[77.5rem] flex-wrap items-center gap-7">
        <Reveal className="flex-1 basis-[28rem]">
          <h2
            className={`m-0 max-w-[26ch] font-serif text-[1.7rem] leading-[1.16] font-light tracking-[-0.02em] md:text-[2.125rem] ${t.title}`}
          >
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="flex flex-wrap gap-3 sm:ml-auto">
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section — plain content wrapper with the standard gutter             */
/* ------------------------------------------------------------------ */

export function Section({
  children,
  className,
  bg = "bg-cream",
  id,
}: {
  children: ReactNode;
  className?: string;
  bg?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${bg} px-6 py-12 md:px-14 md:py-[4rem] ${className ?? ""}`}>
      <div className="mx-auto w-full max-w-[77.5rem]">{children}</div>
    </section>
  );
}
