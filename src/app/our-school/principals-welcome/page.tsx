import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/page";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Principal's Welcome | Canvas International Pre-School CHB Jodhpur",
  description:
    "A welcome from Mrs Khushboo Gupta, principal of Canvas International Pre-School CHB Jodhpur — who personally leads every prospective-parent tour.",
  alternates: { canonical: "/our-school/principals-welcome" },
};

const LETTER = [
  "Thank you for looking at Canvas. If you have found your way to this page, you are probably choosing a first school for your child — which is a bigger decision than the size of the child makes it sound.",
  "At Canvas International Pre-School we are dedicated to a nurturing, stimulating environment where every child can thrive. We support the development of each child through engaging activities, creative exploration and personal attention — and I mean each child, not each class. Children arrive with very different confidence, language and readiness, and our job is to meet them where they actually are.",
  "I believe the early years are crucial for laying the foundation for lifelong learning. Not because of how early a child can read, but because of what they learn about themselves in these years: that trying is safe, that questions are welcome, that they are capable of more than they thought yesterday.",
  "Our staff are committed to a warm, safe and enriching atmosphere that encourages curiosity and growth. They are the reason this school works, and I am fortunate to lead them.",
  "I would rather you came and saw us than took my word for any of it. I lead every prospective-parent tour myself, so if you visit, you will meet me and you can ask me anything. Please do.",
];

export default function PrincipalsWelcomePage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Our School", "/about"], ["Principal's Welcome"]]} />

      <section className="bg-cream px-6 py-10 md:px-14 md:py-[4rem]">
        <div className="mx-auto grid w-full max-w-[71.25rem] items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="mx-auto w-full max-w-[22rem] lg:sticky lg:top-28 lg:max-w-none">
            <RevealImage
              id="hp-15"
              parallax={5}
              className="mb-5 aspect-3/4 w-full rounded-[1.125rem] bg-putty"
              sizes="(max-width: 1024px) 70vw, 28vw"
            />
            <Reveal delay={0.1}>
              <div className="rounded-xl bg-sand px-[1.375rem] py-5">
                <div className="mb-2 font-hand text-[1.875rem] leading-none font-medium text-ink">
                  Khushboo Gupta
                </div>
                <div className="font-sans text-[0.845rem] leading-[1.5] text-muted">
                  Principal
                  <br />
                  Canvas International Pre-School CHB
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal as="div" className="mb-[1.625rem] eyebrow text-[#667080]">
              A welcome from our principal
            </Reveal>
            <SplitHeading
              as="h1"
              lines={["The early years lay the", "foundation for a lifelong", "relationship with learning."]}
              className="mb-[2.125rem] max-w-[22ch] font-serif text-[clamp(2rem,4vw,3.625rem)] leading-[1.08] font-light tracking-[-0.026em] text-ink"
            />
            {LETTER.map((para, i) => (
              <Reveal key={i} delay={0.08 + i * 0.04}>
                <p
                  className={`mb-5 max-w-[62ch] font-sans leading-[1.72] text-body ${
                    i === 0 ? "text-[1.09rem] md:text-[1.19rem]" : "text-[1.03rem] md:text-[1.125rem]"
                  } ${i === LETTER.length - 1 ? "mb-[2.125rem]" : ""}`}
                >
                  {para}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <blockquote className="mb-[2.125rem] border-l-[3px] border-gold py-1.5 pl-[1.625rem]">
                <p className="m-0 max-w-[34ch] font-serif text-[1.4rem] leading-[1.45] font-light italic text-ink md:text-[1.625rem]">
                  Thank you for considering Canvas as the place where your child&apos;s
                  future begins.
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.26} className="flex flex-wrap gap-3">
              <Button href="/admissions#visit" variant="primary" size="lg" magnetic>
                Book a Visit with Khushboo
              </Button>
              <Button href="/our-school/our-team" variant="secondary" size="lg">
                Meet Our Team
              </Button>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
