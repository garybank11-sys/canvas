"use client";

import { useEffect, useRef, useState } from "react";

/* Chopasni Housing Board, Jodhpur */
const LAT = 26.256;
const LON = 73.014;
const BBOX = "73.0040,26.2480,73.0240,26.2640";
const OSM_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${BBOX}&layer=mapnik&marker=${LAT},${LON}`;

/**
 * The map is genuinely deferred: the third-party frame is not mounted at all
 * until the panel is close to the viewport, so it costs nothing — no request,
 * no cookie — to visitors who never scroll this far.
 */
export default function LazyMap({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden rounded-2xl bg-[repeating-linear-gradient(135deg,#e6e8e0_0_8px,#dee1d8_8px_16px)] ${className ?? "aspect-16/10"}`}
    >
      {show ? (
        <iframe
          title="Map showing Canvas International Pre-School, 12/249 Chopasni Housing Board, Jodhpur"
          src={OSM_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[25%] contrast-[102%]"
        />
      ) : (
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[5px] bg-cream/92 px-3.5 py-2.5 text-center font-mono text-[0.69rem] leading-[1.5] tracking-[0.06em] text-[#6b7280] uppercase">
          Embedded map · lazy-loaded
          <br />
          12/249 Chopasni Housing Board
        </span>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute top-[32%] left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-plum shadow-[0_0_0_7px_rgba(230,0,126,0.2)]"
      />
    </div>
  );
}

export const MAP_DIRECTIONS_URL = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=17/${LAT}/${LON}`;
