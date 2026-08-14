"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Heading reveal, line by line.
 *
 * Each line lives inside its own `overflow: hidden` box and slides up from
 * beneath it, so the type appears to be uncovered rather than faded in — the
 * detail that separates a considered site from a `whileInView` sprinkle.
 *
 * Lines are authored, not measured. Measuring wrapped lines means a layout
 * read on every resize and a flash of unmasked text on first paint; for a
 * page with fixed editorial copy, declaring the breaks is both cheaper and
 * more typographically deliberate.
 */
export function SplitHeading({
  lines,
  className,
  as = "h2",
  delay = 0,
  stagger = 0.09,
  once = true,
}: {
  lines: ReactNode[];
  className?: string;
  as?: ElementType;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  const Tag = as;

  if (reduced) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once, margin: "0px 0px -14% 0px" }}
            transition={{
              duration: 1.05,
              delay: delay + i * stagger,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Word-level variant, for the one heading that earns it (the hero H1).
 * Words rise on a tighter stagger with a hint of blur burning off.
 */
export function SplitWords({
  children,
  className,
  delay = 0,
  stagger = 0.045,
}: {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduced = useReducedMotion();
  const words = children.split(" ");

  if (reduced) return <span className={className}>{children}</span>;

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 1.1,
              delay: delay + i * stagger,
              ease: EASE,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
