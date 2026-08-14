import Link from "next/link";
import Button from "@/components/ui/Button";

/**
 * Screen 23 — designed properly because a .php site was replaced: old links
 * survive in WhatsApp forwards and printed material for years.
 */

const SHORTCUTS = [
  { title: "Book a school visit", body: "Tours run throughout the year.", href: "/admissions#visit" },
  { title: "Programmes", body: "Find the right stage for your child.", href: "/programmes" },
  { title: "Life at Canvas", body: "Photographs and videos from the school.", href: "/life-at-canvas" },
  { title: "Contact us", body: "+91 77376 65414 · Chopasni Housing Board.", href: "/contact" },
];

export default function NotFound() {
  return (
    <main id="main" className="bg-cream px-6 pt-40 pb-24 md:px-14">
      <div className="mx-auto w-full max-w-[56.25rem] text-center">
        <div className="mb-5 font-hand text-[3.25rem] leading-none font-medium text-rust">oops</div>
        <h1 className="mb-5 font-serif text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.08] font-light tracking-[-0.024em] text-ink">
          We can&apos;t find that page.
        </h1>
        <p className="mx-auto mb-9 max-w-[52ch] font-sans text-[1.06rem] leading-[1.7] text-body md:text-[1.19rem]">
          It may have moved when we rebuilt the site. Here is where most people are
          heading.
        </p>
        <div className="mb-8 grid gap-3.5 text-left sm:grid-cols-2">
          {SHORTCUTS.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="block rounded-xl border border-line-warm px-[1.625rem] py-6 transition-colors hover:border-rust hover:bg-sand"
            >
              <h2 className="mb-1.5 font-serif text-[1.375rem] leading-[1.2] text-ink">{s.title}</h2>
              <p className="m-0 font-sans text-[0.9rem] leading-[1.6] text-muted">{s.body}</p>
            </Link>
          ))}
        </div>
        <Button href="/" variant="primary" size="lg" magnetic>
          Back to the homepage
        </Button>
      </div>
    </main>
  );
}
