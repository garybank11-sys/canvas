"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Sticky thumb-reach bar, as specified in the mobile design: Call, WhatsApp
 * and Book a Visit within reach on every screen. It stays out of the way over
 * the hero and slides up once the visitor has committed to reading.
 *
 * Plain scroll listener rather than Framer's frame-driven one: a threshold
 * check doesn't need the animation loop, and this keeps working even when
 * rAF is throttled (background tabs, low-power mode).
 */
export default function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-xl xl:hidden"
        >
          <div className="grid grid-cols-3 gap-2">
            <a
              href="tel:+917737665414"
              className="flex items-center justify-center rounded-lg border border-line-tan py-3 font-sans text-[0.85rem] font-medium text-plum"
            >
              Call
            </a>
            <a
              href="https://wa.me/917737665414"
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-center rounded-lg border border-line-tan py-3 font-sans text-[0.85rem] font-medium text-plum"
            >
              WhatsApp
            </a>
            <Link
              href="/admissions#visit"
              className="flex items-center justify-center rounded-lg bg-plum py-3 font-sans text-[0.85rem] font-medium text-cream"
            >
              Book a Visit
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
