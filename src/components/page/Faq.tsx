"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * FAQ list built on native <details>/<summary>, exactly as the design
 * specifies — the answers stay crawlable, keyboard-operable and readable
 * without JavaScript. The only enhancement is the rotating plus marker.
 */
export function FaqList({ children }: { children: ReactNode }) {
  return <div className="border-t border-line-warm">{children}</div>;
}

export function FaqItem({
  question,
  children,
  index = 0,
  last = false,
}: {
  question: string;
  children: ReactNode;
  index?: number;
  last?: boolean;
}) {
  return (
    <motion.details
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.05, ease: EASE }}
      className={`group ${last ? "" : "border-b border-line-warm"}`}
    >
      <summary className="flex cursor-pointer list-none items-baseline gap-5 py-6 font-serif text-[1.19rem] leading-[1.35] text-ink transition-colors hover:text-plum md:text-[1.375rem] [&::-webkit-details-marker]:hidden">
        {question}
        <span
          aria-hidden
          className="ml-auto flex-none font-sans text-2xl font-light text-rust transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="max-w-[72ch] pb-[1.625rem] font-sans text-[1.03rem] leading-[1.72] text-body [&_a]:font-medium [&_a]:text-plum">
        {children}
      </div>
    </motion.details>
  );
}
