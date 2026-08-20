"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The three-step Book a Visit form, with the exact step machine the design
 * document ships: About you → Your child → Your visit → sent.
 *
 * TODO before launch: wire handleSend() to the school's form endpoint or CMS.
 * The design is explicit that nothing is confirmed automatically — the office
 * calls the family back — so the success copy stays honest either way.
 */

const field =
  "w-full box-border min-h-[52px] rounded-lg border border-line-tan bg-cream px-4 py-3.5 " +
  "font-sans text-[1rem] leading-none text-ink placeholder:text-muted/70 " +
  "focus:border-rust focus:outline-none";

const label = "mb-2 block font-sans text-[0.81rem] leading-none font-medium text-ink-soft";

function Step({ children, id }: { children: React.ReactNode; id: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      key={id}
      initial={reduced ? { opacity: 0 } : { opacity: 0, x: 26 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, x: -22 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export default function VisitForm() {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);

  const next = () => (step < 3 ? setStep(step + 1) : setSent(true));
  const back = () => setStep(Math.max(1, step - 1));
  const reset = () => {
    setSent(false);
    setStep(1);
  };

  const STEPS = ["About you", "Your child", "Your visit"];

  return (
    <div className="rounded-[1.125rem] bg-cream px-7 py-9 md:px-11 md:pb-11 md:pt-10">
      {!sent ? (
        <>
          {/* Step rail */}
          <div className="mb-[1.875rem] flex gap-2">
            {STEPS.map((s, i) => {
              const on = step >= i + 1;
              return (
                <div key={s} className="grid flex-1 gap-2.5">
                  <motion.span
                    animate={{ backgroundColor: on ? "#d9007a" : "#e2ded4" }}
                    transition={{ duration: 0.4 }}
                    className="block h-1 rounded-sm"
                  />
                  <span
                    className={`font-sans text-[0.72rem] leading-none font-medium tracking-[0.06em] uppercase ${
                      on ? "text-plum" : "text-[#667080]"
                    }`}
                  >
                    {s}
                  </span>
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <Step id="s1">
                <h3 className="mb-[1.625rem] font-serif text-[1.69rem] leading-[1.2] text-ink">
                  Tell us about you
                </h3>
                <div className="grid gap-[1.125rem]">
                  <div>
                    <label htmlFor="pname" className={label}>
                      Parent or guardian name
                    </label>
                    <input id="pname" name="pname" type="text" placeholder="Full name" className={field} />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="mob" className={label}>
                        Mobile
                      </label>
                      <input id="mob" name="mob" type="tel" placeholder="+91" className={field} />
                    </div>
                    <div>
                      <label htmlFor="eml" className={label}>
                        Email
                      </label>
                      <input id="eml" name="eml" type="email" placeholder="you@example.com" className={field} />
                    </div>
                  </div>
                </div>
              </Step>
            )}

            {step === 2 && (
              <Step id="s2">
                <h3 className="mb-[1.625rem] font-serif text-[1.69rem] leading-[1.2] text-ink">
                  Tell us about your child
                </h3>
                <div className="grid gap-[1.125rem]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cname" className={label}>
                        Child&apos;s name
                      </label>
                      <input id="cname" name="cname" type="text" placeholder="First name" className={field} />
                    </div>
                    <div>
                      <label htmlFor="cdob" className={label}>
                        Date of birth
                      </label>
                      <input id="cdob" name="cdob" type="date" className={field} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="prog" className={label}>
                      Programme of interest
                    </label>
                    <select id="prog" name="prog" className={field} defaultValue="unsure">
                      <option value="unsure">I&apos;m not sure yet — please advise</option>
                      <option>Programme 01</option>
                      <option>Programme 02</option>
                      <option>Programme 03</option>
                      <option>Programme 04</option>
                    </select>
                    <p className="mt-2 mb-0 font-sans text-[0.81rem] leading-[1.5] text-muted">
                      Options populate from the programme collection once the school
                      supplies names and ages.
                    </p>
                  </div>
                </div>
              </Step>
            )}

            {step === 3 && (
              <Step id="s3">
                <h3 className="mb-[1.625rem] font-serif text-[1.69rem] leading-[1.2] text-ink">
                  When would suit you?
                </h3>
                <div className="grid gap-[1.125rem]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="vdate" className={label}>
                        Preferred date
                      </label>
                      <input id="vdate" name="vdate" type="date" className={field} />
                    </div>
                    <div>
                      <label htmlFor="vtime" className={label}>
                        Preferred time
                      </label>
                      <select id="vtime" name="vtime" className={field}>
                        <option>Morning</option>
                        <option>Afternoon</option>
                        <option>Either</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="msg" className={label}>
                      Anything you&apos;d like us to know?{" "}
                      <span className="font-normal text-muted">Optional</span>
                    </label>
                    <textarea
                      id="msg"
                      name="msg"
                      rows={3}
                      placeholder="Questions, or anything about your child we should know"
                      className={`${field} min-h-0 resize-y leading-[1.6]`}
                    />
                  </div>
                  <label
                    htmlFor="consent"
                    className="flex cursor-pointer items-start gap-3 rounded-[0.625rem] bg-sand px-[1.125rem] py-4"
                  >
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      className="mt-0.5 h-[18px] w-[18px] flex-none accent-plum"
                    />
                    <span className="font-sans text-[0.875rem] leading-[1.6] text-body">
                      I agree that Canvas International Pre-School CHB Jodhpur may
                      contact me about this enquiry. My details will not be used for
                      marketing unless I ask.
                    </span>
                  </label>
                </div>
              </Step>
            )}
          </AnimatePresence>

          <div className="mt-[1.875rem] flex items-center gap-3.5">
            {step > 1 && (
              <button
                type="button"
                onClick={back}
                className="min-h-[52px] cursor-pointer rounded-lg border border-line-tan bg-cream px-6 font-sans text-[0.97rem] font-medium text-plum transition-colors hover:border-rust"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={next}
              className="ml-auto min-h-[52px] cursor-pointer rounded-lg border-0 bg-plum px-[1.875rem] font-sans text-[0.97rem] font-medium text-cream transition-colors hover:bg-plum-deep"
            >
              {step < 3 ? "Continue" : "Send My Enquiry"}
            </button>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="pt-5 pb-2"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green font-sans text-[1.625rem] text-green-ink"
          >
            ✓
          </motion.div>
          <h3 className="mb-4 font-serif text-[2rem] leading-[1.15] text-ink">Thank you.</h3>
          <p className="mb-3 max-w-[46ch] font-sans text-[1.09rem] leading-[1.72] text-body">
            Our admissions team will contact you to confirm your visit.
          </p>
          <p className="mb-[1.875rem] max-w-[46ch] font-sans text-[0.94rem] leading-[1.7] text-muted">
            Nothing is booked yet — we&apos;ll agree the time with you first. If
            it&apos;s urgent, call the school office on{" "}
            <a href="tel:+917737665414" className="font-medium text-plum">
              +91 77376 65414
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/life-at-canvas/a-day-at-canvas"
              className="rounded-lg border border-line-tan px-[1.375rem] py-4 font-sans text-[0.94rem] leading-none font-medium text-plum transition-colors hover:border-rust"
            >
              Read A Day at Canvas
            </Link>
            <button
              type="button"
              onClick={reset}
              className="cursor-pointer border-0 bg-transparent px-2 py-4 font-sans text-[0.94rem] leading-none text-muted underline"
            >
              Send another enquiry
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
