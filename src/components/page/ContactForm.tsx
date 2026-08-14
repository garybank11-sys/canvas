"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * "Send us a message" — for everything that isn't an admissions enquiry.
 *
 * TODO before launch: wire handleSend() to the school's form endpoint. Until
 * then the submit shows the acknowledged state without claiming delivery
 * anywhere specific — same honest pattern as the visit form.
 */

const field =
  "w-full box-border min-h-[52px] rounded-lg border border-line-tan bg-cream px-4 py-3.5 " +
  "font-sans text-[1rem] leading-none text-ink placeholder:text-muted/70 " +
  "focus:border-rust focus:outline-none";

const label = "mb-2 block font-sans text-[0.81rem] leading-none font-medium text-ink-soft";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl bg-sand px-8 py-9"
      >
        <div className="mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-green font-sans text-2xl text-green-ink">
          ✓
        </div>
        <h3 className="mb-3 font-serif text-[1.75rem] leading-[1.15] text-ink">Thank you.</h3>
        <p className="mb-6 max-w-[46ch] font-sans text-[1rem] leading-[1.7] text-body">
          We&apos;ll come back to you about your message. If it&apos;s urgent, call
          the school office on{" "}
          <a href="tel:+917737665414" className="font-medium text-plum">
            +91 77376 65414
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="cursor-pointer border-0 bg-transparent p-0 font-sans text-[0.94rem] text-muted underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      className="grid gap-[1.125rem]"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div>
        <label htmlFor="c-name" className={label}>
          Your name
        </label>
        <input id="c-name" name="name" type="text" className={field} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-mob" className={label}>
            Mobile
          </label>
          <input id="c-mob" name="mobile" type="tel" className={field} />
        </div>
        <div>
          <label htmlFor="c-eml" className={label}>
            Email
          </label>
          <input id="c-eml" name="email" type="email" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="c-topic" className={label}>
          What&apos;s this about?
        </label>
        <select id="c-topic" name="topic" className={field}>
          <option>General enquiry</option>
          <option>Admissions question</option>
          <option>Transport</option>
          <option>Careers</option>
          <option>Something about my child</option>
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className={label}>
          Message
        </label>
        <textarea id="c-msg" name="message" rows={4} className={`${field} min-h-0 resize-y leading-[1.6]`} />
      </div>
      <label
        htmlFor="c-consent"
        className="flex cursor-pointer items-start gap-3 rounded-[0.625rem] bg-sand px-[1.125rem] py-4"
      >
        <input
          id="c-consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-[18px] w-[18px] flex-none accent-plum"
        />
        <span className="font-sans text-[0.875rem] leading-[1.6] text-body">
          Canvas may contact me about this message. My details will not be used for
          marketing unless I ask.
        </span>
      </label>
      <button
        type="submit"
        className="min-h-[54px] cursor-pointer rounded-lg border-0 bg-plum font-sans text-[1rem] font-medium text-cream transition-colors hover:bg-plum-deep"
      >
        Send My Message
      </button>
    </form>
  );
}
