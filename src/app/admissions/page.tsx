import type { Metadata } from "next";
import { AmberTag, Breadcrumbs, ClosingBand, DefinitionRow } from "@/components/page";
import { FaqItem, FaqList } from "@/components/page/Faq";
import { ToConfirm } from "@/components/page";
import VisitForm from "@/components/page/VisitForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Preschool Admissions in Jodhpur | Canvas CHB",
  description:
    "Your child's Canvas journey can start with a visit. Book a school tour led by the principal, read admissions FAQs, and see the admission process step by step.",
  alternates: { canonical: "/admissions" },
};

const STEPS = [
  { rule: "border-peach", n: "01", ink: "text-plum", title: "Discover Canvas", body: "Explore our philosophy, learning approach and school life." },
  { rule: "border-gold", n: "02", ink: "text-gold-deep", title: "Arrange a visit", body: "Request a convenient date. Tours run throughout the year." },
  { rule: "border-green", n: "03", ink: "text-[#26705f]", title: "Meet the team", body: "Discuss your child's needs and learn more about the programme." },
  { rule: "border-blue", n: "04", ink: "text-[#2c5686]", title: "Apply", body: "Complete the admission process. Documentation list to be confirmed by the school." },
  { rule: "border-plum", n: "05", ink: "text-plum", title: "Prepare for the first day", body: "Settling-in guidance once enrolment is confirmed." },
];

/* FAQPage structured data, as the design's SEO panel specifies. */
const FAQS: { q: string; a: string }[] = [
  {
    q: "How can I visit the school?",
    a: "Tours for prospective parents run regularly throughout the year. Each tour is led by the principal, Mrs Khushboo Gupta — you will see classes in action and can ask about the school and its provisions. Call the school office on +91 77376 65414 or use the form above.",
  },
  {
    q: "What does the admission process involve?",
    a: "Explore the school, arrange a visit, meet the team to talk about your child, then complete the admission process if Canvas feels right for your family. Applications are accepted without reference to a child's ability or aptitude.",
  },
  {
    q: "How does Canvas help children settle in?",
    a: "The school runs a well-established programme to support transition, with defined procedures so that no child is left out whatever stage they join at. The aim is for children to be happy, independent and confident going into their next phase of learning.",
  },
  {
    q: "Does Canvas provide transport?",
    a: "Van and auto transport arrangements are available. [Routes, coverage area and charges to be confirmed by Canvas.]",
  },
  {
    q: "Which programmes does Canvas offer, and from what age?",
    a: "[Programme names and age ranges to be confirmed by Canvas.] Until then, call the office and we will advise on the right stage for your child.",
  },
  { q: "What are the school timings?", a: "[School hours to be confirmed by Canvas.]" },
  { q: "What documents are required?", a: "[Documentation list to be confirmed by Canvas.]" },
  {
    q: "How does Canvas approach safeguarding?",
    a: "Children's health, safety and wellbeing are paramount. Safeguarding is a shared responsibility across all staff, who receive training for it, and any concern can be raised with school staff or the principal directly.",
  },
  {
    q: "How can I speak to the principal?",
    a: "Mrs Khushboo Gupta can be reached through the school office on +91 77376 65414, or by email at canvas.jodhpur@gmail.com. She leads every prospective-parent tour personally.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function AdmissionsPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        // Static object defined above — no user input reaches this string.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumbs trail={[["Home", "/"], ["Admissions"]]} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-sand px-6 py-10 md:px-14 md:py-[4rem]">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[12.5rem] -left-[10rem] h-[30rem] w-[30rem] rounded-full bg-[#fdf6e3]"
        />
        <div className="relative mx-auto grid w-full max-w-[77.5rem] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <Reveal as="div" className="mb-6 eyebrow text-[#667080]">
              Admissions
            </Reveal>
            <SplitHeading
              as="h1"
              lines={["Your child's Canvas journey", "can start with a visit."]}
              className="mb-[1.625rem] max-w-[20ch] font-serif text-[clamp(2.1rem,4.4vw,4.125rem)] leading-[1.06] font-light tracking-[-0.026em] text-ink"
            />
            <Reveal delay={0.14}>
              <p className="mb-8 max-w-[54ch] font-sans text-[1.06rem] leading-[1.68] text-body md:text-[1.19rem]">
                Choosing a first school is personal. Come and see Canvas in action,
                meet our team and ask the questions that matter to your family.
              </p>
            </Reveal>
            <Reveal delay={0.22} className="flex flex-wrap gap-3">
              <Button href="#visit" variant="primary" size="lg" magnetic>
                Book a Visit
              </Button>
              <Button href="#faqs" variant="secondary" size="lg">
                Read Admissions FAQs
              </Button>
            </Reveal>
          </div>
          <RevealImage
            id="ad-1"
            parallax={6}
            className="aspect-square w-full rounded-tl-3xl rounded-tr-[15rem] rounded-br-3xl rounded-bl-[15rem] bg-putty"
            sizes="(max-width: 1024px) 92vw, 40vw"
          />
        </div>
      </section>

      <DefinitionRow question="How do I apply to Canvas International Pre-School in Jodhpur?">
        Start by arranging a school visit. Tours for prospective parents run
        regularly throughout the year and are led by the principal, Mrs Khushboo
        Gupta — you will see classes in action and can ask about the school and its
        provisions. To arrange a visit, call the school office on +91 77376 65414 or
        send the form on this page. Applications are accepted without reference to a
        child&apos;s ability or aptitude.
      </DefinitionRow>

      {/* Process */}
      <section className="bg-cream px-6 py-12 md:px-14 md:py-16">
        <div className="mx-auto w-full max-w-[77.5rem]">
          <SplitHeading
            lines={["The admission process,", "step by step."]}
            className="mb-12 max-w-[20ch] font-serif text-[clamp(1.9rem,3.7vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
          />
          <Stagger className="grid gap-x-0 gap-y-9 sm:grid-cols-2 lg:grid-cols-5" stagger={0.08}>
            {STEPS.map((s, i) => (
              <StaggerItem
                key={s.n}
                className={`border-t-2 pt-[1.625rem] ${s.rule} ${
                  i === 0 ? "lg:pr-6" : i === STEPS.length - 1 ? "lg:pl-6" : "lg:px-6"
                }`}
              >
                <div className={`mb-4 font-mono text-[0.875rem] leading-none ${s.ink}`}>{s.n}</div>
                <h3 className="mb-2.5 font-serif text-[1.44rem] leading-[1.15] text-ink">{s.title}</h3>
                <p className="m-0 font-sans text-[0.9rem] leading-[1.65] text-muted">{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Age guidance */}
      <section id="finder" className="scroll-mt-24 bg-sand px-6 py-12 md:px-14 md:py-[4rem]">
        <Reveal className="mx-auto w-full max-w-[65rem] rounded-[1.125rem] border border-line-warm bg-cream px-8 py-10 md:px-[3.25rem] md:py-12">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <div className="mb-[1.125rem] eyebrow text-[#667080]">Age guidance</div>
              <h2 className="mb-[1.125rem] font-serif text-[1.75rem] leading-[1.12] font-light tracking-[-0.02em] text-ink md:text-[2.5rem]">
                Where might my child begin?
              </h2>
              <p className="m-0 font-sans text-[1rem] leading-[1.7] text-body md:text-[1.03rem]">
                Enter a date of birth and we will point to the stage that usually
                fits. Eligibility is always confirmed by our admissions team.
              </p>
            </div>
            <div>
              <label htmlFor="dob-finder" className="mb-2 block font-sans text-[0.81rem] leading-none font-medium text-ink-soft">
                Child&apos;s date of birth
              </label>
              <input
                id="dob-finder"
                type="date"
                className="mb-3.5 min-h-[52px] w-full rounded-lg border border-line-tan bg-cream px-4 py-3.5 font-sans text-[0.97rem] text-ink focus:border-rust focus:outline-none"
              />
              <button
                type="button"
                className="min-h-[52px] w-full cursor-pointer rounded-lg border-0 bg-plum font-sans text-[0.97rem] font-medium text-cream transition-colors hover:bg-plum-deep"
              >
                Show suggested stage
              </button>
              <div className="mt-4 rounded-[0.625rem] border border-gold-line bg-gold-soft px-[1.125rem] py-4">
                <div className="mb-2 font-sans text-[0.72rem] leading-none font-medium tracking-[0.14em] text-gold-ink uppercase">
                  Logic to confirm
                </div>
                <p className="m-0 font-sans text-[0.875rem] leading-[1.6] text-gold-deep">
                  Left unbuilt on purpose. The cut-off rules must come from Canvas CHB
                  Jodhpur — a borrowed age table would give parents wrong answers.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Book a visit */}
      <section id="visit" className="scroll-mt-24 bg-plum px-6 py-12 md:px-14 md:py-16">
        <div className="mx-auto grid w-full max-w-[73.75rem] items-start gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <Reveal as="div" className="mb-[1.375rem] eyebrow text-gold-soft">
              Book a visit
            </Reveal>
            <SplitHeading
              lines={["Tell us a little, and", "we'll take it from there."]}
              className="mb-[1.375rem] font-serif text-[clamp(1.8rem,3.5vw,2.75rem)] leading-[1.1] font-light tracking-[-0.02em] text-cream"
            />
            <Reveal delay={0.12}>
              <p className="mb-8 max-w-[46ch] font-sans text-[1.03rem] leading-[1.7] text-cream/75">
                Three short steps. Nothing is confirmed automatically — the school
                office calls you to agree a time that works.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="grid gap-4 border-t border-cream/20 pt-[1.625rem]">
                <a href="tel:+917737665414" className="font-sans text-[1.06rem] leading-none font-medium text-gold-soft">
                  Prefer to talk? +91 77376 65414
                </a>
                <a
                  href="https://wa.me/917737665414"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-sans text-[1rem] leading-none text-cream/80 hover:text-cream"
                >
                  Message us on WhatsApp
                </a>
                <a href="mailto:canvas.jodhpur@gmail.com" className="font-sans text-[1rem] leading-none text-cream/80 hover:text-cream">
                  canvas.jodhpur@gmail.com
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <VisitForm />
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-24 bg-cream px-6 py-12 md:px-14 md:py-16">
        <div className="mx-auto w-full max-w-[62.5rem]">
          <SplitHeading
            lines={["Admissions questions, answered."]}
            className="mb-3.5 font-serif text-[clamp(1.9rem,3.7vw,2.875rem)] leading-[1.1] font-light tracking-[-0.02em] text-ink"
          />
          <Reveal delay={0.1}>
            <p className="mb-10 max-w-[60ch] font-sans text-[1.06rem] leading-[1.7] text-body">
              Where an answer depends on operational detail we haven&apos;t verified,
              it says so rather than guessing.
            </p>
          </Reveal>
          <FaqList>
            <FaqItem question="How can I visit the school?" index={0}>
              <p className="m-0">
                Tours for prospective parents run regularly throughout the year. Each
                tour is led by the principal, Mrs Khushboo Gupta — you will see
                classes in action and can ask about the school and its provisions.
                Call the school office on{" "}
                <a href="tel:+917737665414">+91 77376 65414</a> or use the form
                above.
              </p>
            </FaqItem>
            <FaqItem question="What does the admission process involve?" index={1}>
              <p className="m-0">
                Explore the school, arrange a visit, meet the team to talk about your
                child, then complete the admission process if Canvas feels right for
                your family. Applications are accepted without reference to a
                child&apos;s ability or aptitude.
              </p>
            </FaqItem>
            <FaqItem question="How does Canvas help children settle in?" index={2}>
              <p className="m-0">
                The school runs a well-established programme to support transition,
                with defined procedures so that no child is left out whatever stage
                they join at. The aim is for children to be happy, independent and
                confident going into their next phase of learning.
              </p>
            </FaqItem>
            <FaqItem question="Does Canvas provide transport?" index={3}>
              <p className="m-0">
                Van and auto transport arrangements are available.{" "}
                <ToConfirm>[Routes, coverage area and charges to be confirmed by Canvas.]</ToConfirm>
              </p>
            </FaqItem>
            <FaqItem question="Which programmes does Canvas offer, and from what age?" index={4}>
              <p className="m-0">
                <ToConfirm>[Programme names and age ranges to be confirmed by Canvas.]</ToConfirm>{" "}
                Until then, call the office and we will advise on the right stage for
                your child.
              </p>
            </FaqItem>
            <FaqItem question="What are the school timings?" index={5}>
              <p className="m-0">
                <ToConfirm>[School hours to be confirmed by Canvas.]</ToConfirm>
              </p>
            </FaqItem>
            <FaqItem question="What documents are required?" index={6}>
              <p className="m-0">
                <ToConfirm>[Documentation list to be confirmed by Canvas.]</ToConfirm>
              </p>
            </FaqItem>
            <FaqItem question="How does Canvas approach safeguarding?" index={7}>
              <p className="m-0">
                Children&apos;s health, safety and wellbeing are paramount.
                Safeguarding is a shared responsibility across all staff, who receive
                training for it, and any concern can be raised with school staff or
                the principal directly.{" "}
                <Link href="/safeguarding">Read the full safeguarding page →</Link>
              </p>
            </FaqItem>
            <FaqItem question="How can I speak to the principal?" index={8} last>
              <p className="m-0">
                Mrs Khushboo Gupta can be reached through the school office on{" "}
                <a href="tel:+917737665414">+91 77376 65414</a>, or by email at{" "}
                <a href="mailto:canvas.jodhpur@gmail.com">canvas.jodhpur@gmail.com</a>.
                She leads every prospective-parent tour personally.
              </p>
            </FaqItem>
          </FaqList>
        </div>
      </section>

      <ClosingBand tone="sand" title="Still deciding? Come and see an ordinary working day.">
        <Button href="#visit" variant="primary" size="lg" magnetic>
          Book a Visit
        </Button>
        <Button href="tel:+917737665414" variant="secondary" size="lg">
          Call the office
        </Button>
      </ClosingBand>
    </main>
  );
}
