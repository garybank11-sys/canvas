/**
 * The brand's zigzag band edge — yellow teeth biting into the neighbouring
 * section, as on the reference comp's header and admissions band.
 *
 * Rendered as one stretched SVG polygon: full-width strip whose bottom edge
 * alternates between the band and the ground every 24px. `flip` mirrors it
 * vertically for a top edge (teeth pointing up). Colour comes from
 * `currentColor`, so callers set a text-* class on the wrapper.
 */

const W = 1440;
const TOOTH = 24; // half a tooth: tip-to-valley horizontal run
const H = 20;

const points = (() => {
  let pts = `0,0 ${W},0`;
  for (let i = 0; i * TOOTH <= W; i++) {
    pts += ` ${W - i * TOOTH},${i % 2 ? H : 0}`;
  }
  return pts;
})();

export default function Zigzag({
  flip = false,
  className,
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={`block h-4 w-full md:h-5 ${flip ? "-scale-y-100" : ""} ${className ?? ""}`}
    >
      <polygon points={points} fill="currentColor" />
    </svg>
  );
}
