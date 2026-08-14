/**
 * A whisper of paper grain over the whole page.
 *
 * The palette is almost entirely flat warm neutrals, which is exactly where
 * large gradients band on 8-bit displays. A fixed noise layer at ~3% breaks
 * the banding up and gives the cream a printed rather than screen quality.
 * Pure SVG — no image request, no JavaScript.
 */
export default function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] opacity-[0.035] mix-blend-multiply"
    >
      <svg className="h-full w-full">
        <filter id="canvas-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#canvas-grain)" />
      </svg>
    </div>
  );
}
