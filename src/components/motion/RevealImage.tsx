"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { photo, type PhotoId } from "@/lib/photos";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The workhorse image component. Three things happen at once:
 *
 *  1. the frame uncovers itself with a clip-path wipe as it enters,
 *  2. the photograph inside starts oversized and settles to its true scale,
 *  3. it drifts against the scroll for the whole time it is on screen.
 *
 * (3) is what sells the depth — a still image inside a moving frame reads as
 * flat no matter how nice the entrance is.
 */
export default function RevealImage({
  id,
  className,
  imgClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  /** Parallax travel as a percentage of the frame height. 0 disables it. */
  parallax = 7,
  /** Overscale the photo so parallax never exposes an edge. */
  overscale,
  delay = 0,
  rounded,
  /**
   * Cover the nearest positioned ancestor instead of establishing our own
   * box — the equivalent of the design doc's `position:absolute;inset:0`
   * image slots.
   */
  fill = false,
}: {
  id: PhotoId;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: number;
  overscale?: number;
  delay?: number;
  rounded?: string;
  fill?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const slot = photo(id);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Spring the progress so the drift keeps moving a beat after the scroll stops.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const travel = reduced ? 0 : parallax;
  const y = useTransform(smooth, [0, 1], [`${-travel}%`, `${travel}%`]);

  // Enough overscale to cover the travel at both extremes, plus a margin.
  const scale = overscale ?? 1 + (travel * 2) / 100 + 0.04;

  return (
    <div
      ref={ref}
      className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden ${rounded ?? ""} ${className ?? ""}`}
    >
      {/* Layer 1 — the wipe */}
      <motion.div
        className="absolute inset-0"
        initial={
          reduced ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: "inset(0% 0% 100% 0%)" }
        }
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1.15, delay, ease: EASE }}
      >
        {/* Layer 2 — the scroll drift. Kept separate from layer 3 so a
            continuously-updating `y` never fights the one-shot scale. */}
        <motion.div className="absolute inset-0" style={{ y }}>
          <motion.div
            className="absolute inset-0"
            initial={reduced ? { scale } : { scale: scale * 1.14 }}
            whileInView={{ scale }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1.6, delay, ease: EASE }}
          >
            <Image
              src={slot.src}
              alt={slot.alt}
              fill
              sizes={sizes}
              priority={priority}
              className={`object-cover ${imgClassName ?? ""}`}
              style={{ objectPosition: slot.position ?? "50% 50%" }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
