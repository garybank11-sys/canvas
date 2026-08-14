"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A two-part cursor: a hard dot that tracks the pointer exactly, and a soft
 * ring that lags behind it on a spring. The ring swells and inverts over
 * anything clickable.
 *
 * Only mounts on fine pointers — it would be dead weight on a phone.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;
    setEnabled(true);

    // Start off-screen so the cursor doesn't flash at 0,0 before first move.
    const pointer = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let hovering = false;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;

      const interactive = (e.target as HTMLElement | null)?.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="grow"]',
      );
      hovering = Boolean(interactive);
    };

    const render = () => {
      // Critically-damped-ish lerp. 0.16 reads as "heavy but responsive".
      trail.x += (pointer.x - trail.x) * 0.16;
      trail.y += (pointer.y - trail.y) * 0.16;

      if (dot.current) {
        dot.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }
      if (ring.current) {
        const scale = hovering ? 1.9 : 1;
        ring.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        ring.current.style.backgroundColor = hovering
          ? "rgba(122, 47, 69, 0.10)"
          : "transparent";
        ring.current.style.borderColor = hovering
          ? "rgba(122, 47, 69, 0.55)"
          : "rgba(122, 47, 69, 0.30)";
      }
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={ring}
        className="absolute top-0 left-0 h-9 w-9 rounded-full border transition-[background-color,border-color] duration-300 will-change-transform"
      />
      <div
        ref={dot}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-plum will-change-transform"
      />
    </div>
  );
}
