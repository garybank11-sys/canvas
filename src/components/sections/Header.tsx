"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Button from "@/components/ui/Button";
import Wordmark from "@/components/ui/Wordmark";

/** `section` gathers every route that lights this nav item up. */
const NAV = [
  { label: "Our School", href: "/about", section: ["/about", "/our-school"] },
  { label: "Learning", href: "/approach", section: ["/approach", "/learning", "/programmes", "/activities", "/facilities"] },
  { label: "Life at Canvas", href: "/life-at-canvas", section: ["/life-at-canvas", "/events", "/calendar", "/safeguarding"] },
  { label: "Admissions", href: "/admissions", section: ["/admissions"] },
  { label: "Parents", href: "/parent-resources", section: ["/parent-resources", "/parent-stories", "/careers"] },
  { label: "Contact", href: "/contact", section: ["/contact"] },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  const isActive = (item: (typeof NAV)[number]) =>
    item.section.some((s) => pathname === s || pathname.startsWith(`${s}/`));

  // The homepage hero is designed to sit under a transparent bar; every other
  // page opens with a colour band, so the bar goes solid immediately there.
  const solid = condensed || pathname !== "/";

  // Reading-progress rule under the bar.
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  // Plain listener: a threshold check shouldn't depend on the animation
  // frame loop (throttled in background tabs).
  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A locked body behind an open full-screen menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid
            ? "bg-cream/85 shadow-[0_1px_0_0_rgba(238,230,216,1),0_16px_40px_-32px_rgba(58,27,40,0.5)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div
          className={`flex items-center gap-6 px-6 transition-[padding] duration-500 md:px-14 2xl:gap-9 ${
            condensed ? "py-3" : "py-[1.35rem]"
          }`}
        >
          <Wordmark compact={condensed} />

          <nav className="ml-2 hidden items-center gap-[1.6rem] xl:flex">
            {NAV.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "true" : undefined}
                  className={`group relative py-1.5 font-sans text-[0.9rem] font-medium whitespace-nowrap transition-colors duration-300 hover:text-plum ${
                    active ? "text-plum" : "text-[#4b3340]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-rust transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3.5">
            <a
              href="tel:+917737665414"
              className="hidden font-sans text-[0.85rem] font-medium whitespace-nowrap text-muted transition-colors hover:text-plum 2xl:block"
            >
              +91 77376 65414
            </a>
            {/* Wrapped rather than `hidden` on the buttons themselves: the
                Button base carries `inline-flex`, which would win the display
                cascade against `hidden`. */}
            <div className="hidden items-center gap-3.5 sm:flex">
              <Button href="/contact" variant="secondary" size="sm" className="whitespace-nowrap">
                Enquire
              </Button>
              <Button href="/admissions#visit" variant="primary" size="sm" magnetic className="whitespace-nowrap">
                Book a Visit
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 grid h-11 w-11 place-items-center rounded-lg border border-line-tan bg-cream/70 xl:hidden"
            >
              <span className="grid gap-[5px]">
                <motion.span
                  animate={open ? { rotate: 45, y: 6.5, width: 20 } : { rotate: 0, y: 0, width: 20 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="block h-[1.5px] bg-ink"
                />
                <motion.span
                  animate={open ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="block h-[1.5px] w-5 bg-ink"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -6.5, width: 20 } : { rotate: 0, y: 0, width: 14 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="block h-[1.5px] bg-ink"
                />
              </span>
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: progress }}
          className="h-[2px] origin-left bg-gradient-to-r from-gold via-rust to-plum"
        />
      </motion.header>

      {/* Full-screen menu — the design explicitly rules out a shrunken desktop nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 bg-plum-dark xl:hidden"
          >
            <div className="flex h-full flex-col justify-center px-6 pt-24 pb-32 sm:px-10">
              <nav className="grid">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[3.5rem] items-center justify-between border-b border-cream/12 font-serif text-[1.85rem] leading-tight font-light text-cream sm:text-[2.2rem]"
                    >
                      {item.label}
                      <span className="font-sans text-lg text-gold">+</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
                className="mt-10 grid gap-3"
              >
                <Button href="/admissions#visit" variant="gold" size="lg" className="w-full">
                  Book a School Visit
                </Button>
                <a
                  href="tel:+917737665414"
                  className="text-center font-sans text-[0.95rem] text-cream/70"
                >
                  +91 77376 65414
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
