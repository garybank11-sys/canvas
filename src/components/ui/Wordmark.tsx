import Link from "next/link";

export default function Wordmark({
  tone = "ink",
  compact = false,
}: {
  tone?: "ink" | "cream";
  compact?: boolean;
}) {
  const title = tone === "cream" ? "text-cream" : "text-ink";
  const sub = tone === "cream" ? "text-cream/60" : "text-[#75624d]";

  return (
    <Link href="#top" className="group flex flex-none items-center gap-[0.7rem]">
      <span className="flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-[0.56rem] bg-plum font-serif text-[1.2rem] leading-none text-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6">
        C
      </span>
      <span className="block">
        <span className={`block font-serif text-[1.19rem] leading-none font-medium ${title}`}>
          Canvas
        </span>
        {!compact && (
          <span
            className={`mt-[3px] hidden font-sans text-[0.69rem] leading-[1.4] font-medium tracking-[0.2em] uppercase sm:block ${sub}`}
          >
            International Pre-School · CHB
          </span>
        )}
      </span>
    </Link>
  );
}
