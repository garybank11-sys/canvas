import Link from "next/link";
import type { ReactNode } from "react";
import Magnetic from "@/components/motion/Magnetic";

type Variant = "primary" | "secondary" | "gold" | "white" | "ghost" | "outline-dark";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-lg font-sans font-medium " +
  "transition-[background-color,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] " +
  "will-change-transform";

const variants: Record<Variant, string> = {
  primary: "bg-plum text-cream hover:bg-plum-deep shadow-[0_10px_24px_-16px_rgba(38,49,61,0.9)]",
  secondary:
    "bg-cream text-plum border border-line-tan hover:bg-sand hover:border-rust",
  gold: "bg-gold text-ink hover:bg-[#f2d900]",
  white: "bg-cream text-ink hover:bg-white shadow-[0_10px_24px_-18px_rgba(38,49,61,0.5)]",
  ghost: "text-cream border border-cream/35 hover:bg-cream/10",
  "outline-dark": "text-plum border border-line-tan hover:bg-cream hover:border-rust",
};

const sizes = {
  sm: "px-5 py-3.5 text-sm",
  md: "px-[1.3rem] py-[0.95rem] text-[0.95rem]",
  lg: "px-[1.7rem] py-[1.15rem] text-[0.97rem]",
} as const;

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  magnetic = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  className?: string;
  magnetic?: boolean;
}) {
  const link = (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className ?? ""}`}
    >
      {children}
    </Link>
  );

  // The magnetic wrapper is an inline-block span, which shrink-wraps: any
  // width utilities (w-full etc.) must land on it as well as the link, or
  // they resolve against a collapsed parent and do nothing.
  return magnetic ? <Magnetic className={className}>{link}</Magnetic> : link;
}

/**
 * The underlined text link used to close most sections. The rule wipes from
 * left to right on hover and the arrow steps forward with it.
 */
export function ArrowLink({
  href,
  children,
  className,
  tone = "plum",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "plum" | "cream";
}) {
  const colour = tone === "cream" ? "text-cream" : "text-plum";
  const rule = tone === "cream" ? "bg-cream/35" : "bg-line-tan";
  const ruleOn = tone === "cream" ? "bg-cream" : "bg-plum";

  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center gap-2.5 pb-1.5 font-sans text-[0.97rem] font-medium ${colour} ${className ?? ""}`}
    >
      <span>{children}</span>
      <span className="text-[1.05rem] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
        →
      </span>
      <span className={`absolute bottom-0 left-0 h-px w-full ${rule}`} />
      <span
        className={`absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 ${ruleOn}`}
      />
    </Link>
  );
}
