import Link from "next/link";

/**
 * The rebranded logo lockup: magenta tile, handwritten magenta "Canvas"
 * script, small-caps descriptor underneath — per the reference comp.
 */
export default function Wordmark({
  tone = "ink",
  compact = false,
}: {
  tone?: "ink" | "cream";
  compact?: boolean;
}) {
  const sub = tone === "cream" ? "text-cream/65" : "text-ink";

  return (
    <Link href="/" className="group flex flex-none items-center gap-[0.7rem]">
      <span className="flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-[0.56rem] bg-plum font-serif text-[1.2rem] leading-none text-cream transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6">
        C
      </span>
      <span className="block">
        <span className={`block font-hand text-[1.5rem] leading-[0.85] font-semibold ${tone === "cream" ? "text-rust" : "text-plum"}`}>
          Canvas
        </span>
        {!compact && (
          <span
            className={`mt-[3px] block font-sans text-[0.6rem] leading-[1.3] font-semibold tracking-[0.18em] uppercase ${sub}`}
          >
            International Pre-School
          </span>
        )}
      </span>
    </Link>
  );
}
