import Link from "next/link";
import Button from "@/components/ui/Button";

const COLUMNS = [
  {
    title: "Canvas",
    links: [
      { label: "About", href: "/about" },
      { label: "Principal's Welcome", href: "/our-school/principals-welcome" },
      { label: "Our Approach", href: "/approach" },
      { label: "Safeguarding", href: "/safeguarding" },
    ],
  },
  {
    title: "Learning",
    links: [
      { label: "Programmes", href: "/programmes" },
      { label: "Activities & Enrichment", href: "/activities" },
      { label: "Facilities", href: "/facilities" },
      { label: "Life at Canvas", href: "/life-at-canvas" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Admissions", href: "/admissions" },
      { label: "Book a Visit", href: "/admissions#visit" },
      { label: "Admissions FAQs", href: "/admissions#faqs" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Parents",
    links: [
      { label: "Calendar", href: "/calendar" },
      { label: "Events", href: "/events" },
      { label: "Gallery", href: "/life-at-canvas" },
      { label: "Join Our Team", href: "/careers" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-plum-dark px-6 pt-16 pb-[1.875rem] md:px-14">
      <div className="mx-auto grid w-full max-w-[77.5rem] gap-10 border-b border-cream/14 pb-11 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div>
          <div className="mb-[1.125rem] flex items-center gap-[0.7rem]">
            <span className="flex h-8 w-8 items-center justify-center rounded-[0.56rem] bg-plum font-serif text-[1.125rem] leading-none text-cream">
              C
            </span>
            <span className="font-hand text-[1.5rem] leading-none font-semibold text-plum">
              Canvas
            </span>
          </div>
          <p className="mb-5 max-w-[32ch] font-sans text-[0.9rem] leading-[1.7] text-cream/60">
            Canvas International Pre-School, Chopasni Housing Board, Jodhpur. A warm,
            play-led start to school life.
          </p>
          <address className="mb-6 font-sans text-[0.875rem] leading-[1.75] not-italic text-cream/60">
            12/249 Chopasni Housing Board
            <br />
            Jodhpur – 342008, Rajasthan
          </address>
          <Button href="/admissions#visit" variant="gold" size="sm">
            Book a Visit
          </Button>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="mb-[1.125rem] eyebrow text-gold">{col.title}</h2>
            <ul className="grid list-none gap-2.5 p-0">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="font-sans text-[0.9rem] leading-[1.3] text-cream/78 transition-colors duration-300 hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[77.5rem] flex-wrap items-center gap-5 pt-6">
        <p className="font-sans text-[0.81rem] leading-[1.5] text-cream/45">
          © {new Date().getFullYear()} Canvas International Pre-School CHB Jodhpur.
          CANVAS is a registered trademark.
        </p>
        <div className="flex gap-5 sm:ml-auto">
          <Link
            href="#privacy"
            className="font-sans text-[0.81rem] leading-none text-cream/55 transition-colors hover:text-cream"
          >
            Privacy
          </Link>
          <Link
            href="#cookies"
            className="font-sans text-[0.81rem] leading-none text-cream/55 transition-colors hover:text-cream"
          >
            Cookies
          </Link>
          <a
            href="https://www.instagram.com/canvas_chb_official/"
            target="_blank"
            rel="noreferrer noopener"
            className="font-sans text-[0.81rem] leading-none text-cream/55 transition-colors hover:text-cream"
          >
            Instagram
          </a>
          <a
            href="https://wa.me/917737665414"
            target="_blank"
            rel="noreferrer noopener"
            className="font-sans text-[0.81rem] leading-none text-cream/55 transition-colors hover:text-cream"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
