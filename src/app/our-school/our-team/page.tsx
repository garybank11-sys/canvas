import type { Metadata } from "next";
import { AmberTag, Breadcrumbs, Section } from "@/components/page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import RevealImage from "@/components/motion/RevealImage";
import Button from "@/components/ui/Button";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Our Team | Canvas International Pre-School CHB Jodhpur",
  description:
    "The people your child will know by name — led by principal Khushboo Gupta, who personally leads every prospective-parent tour.",
  alternates: { canonical: "/our-school/our-team" },
};

const STAFF: PhotoId[] = ["staff-1", "staff-2", "staff-3"];

export default function OurTeamPage() {
  return (
    <main id="main">
      <Breadcrumbs trail={[["Home", "/"], ["Our School", "/about"], ["Our Team"]]} />

      <section className="bg-sand px-6 py-16 md:px-14 md:py-20">
        <div className="mx-auto grid w-full max-w-[77.5rem] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <Reveal as="div" className="mb-[1.625rem] eyebrow text-[#7a8290]">
              Our team
            </Reveal>
            <SplitHeading
              lines={["The people your child", "will know by name."]}
              className="mb-[1.625rem] max-w-[20ch] font-serif text-[clamp(2.1rem,4.3vw,3.875rem)] leading-[1.06] font-light tracking-[-0.026em] text-ink"
            />
            <Reveal delay={0.14}>
              <p className="m-0 max-w-[54ch] font-sans text-[1.06rem] leading-[1.66] text-body md:text-[1.19rem]">
                A preschool is only as good as the adults in the room. Ours are
                passionate about what young children can do when someone takes the
                time to notice.
              </p>
            </Reveal>
          </div>
          <RevealImage
            id="hp-1"
            parallax={6}
            className="order-first aspect-4/3 w-full rounded-[1.25rem] bg-putty lg:order-none"
            sizes="(max-width: 1024px) 92vw, 40vw"
          />
        </div>
      </section>

      <Section className="md:py-[5.5rem]">
        <Reveal as="div" className="mb-[1.625rem] eyebrow text-[#7a8290]">
          Leadership
        </Reveal>
        <div className="grid items-start gap-11 border-b border-line-warm pb-12 md:grid-cols-[0.4fr_1.6fr]">
          <RevealImage
            id="hp-15"
            parallax={5}
            className="mx-auto aspect-3/4 w-full max-w-[16rem] rounded-2xl bg-putty md:max-w-none"
            sizes="(max-width: 768px) 60vw, 22vw"
          />
          <div>
            <Reveal>
              <h2 className="mb-1.5 font-serif text-[1.7rem] leading-[1.15] text-ink md:text-[2.125rem]">
                Khushboo Gupta
              </h2>
              <div className="mb-[1.375rem] font-sans text-[0.875rem] font-medium tracking-[0.08em] text-[#7a8290] uppercase">
                Principal
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mb-5 max-w-[64ch] font-sans text-[1.03rem] leading-[1.72] text-body md:text-[1.09rem]">
                Mrs Gupta leads the school and personally leads every
                prospective-parent tour. If you visit Canvas, she is the person who
                will walk you through the classrooms and answer your questions.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <blockquote className="mb-6 border-l-[3px] border-gold py-1 pl-[1.375rem]">
                <p className="m-0 max-w-[44ch] font-serif text-[1.2rem] leading-[1.45] font-light italic text-ink md:text-[1.375rem]">
                  “We believe that the early years are crucial for laying the
                  foundation for lifelong learning.”
                </p>
              </blockquote>
            </Reveal>
            <Reveal delay={0.2} className="flex flex-wrap gap-3">
              <Button href="/our-school/principals-welcome" variant="outline-dark" size="md">
                Read Khushboo&apos;s Welcome
              </Button>
              <Button href="tel:+917737665414" variant="outline-dark" size="md">
                Speak to the principal
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="pt-11">
          <Reveal as="div" className="mb-[1.625rem] eyebrow text-[#7a8290]">
            Teaching &amp; support team
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {STAFF.map((photo) => (
              <StaggerItem key={photo} className="overflow-hidden rounded-[0.875rem] border border-line-warm">
                <RevealImage id={photo} parallax={4} className="aspect-square w-full bg-putty" sizes="(max-width: 640px) 92vw, 23vw" />
                <div className="px-[1.375rem] pt-5 pb-6">
                  <h3 className="mb-1 font-serif text-[1.31rem] leading-[1.2] text-ink">Name</h3>
                  <div className="mb-3 font-sans text-[0.78rem] font-medium tracking-[0.08em] text-[#7a8290] uppercase">
                    Role
                  </div>
                  <p className="m-0 font-sans text-[0.875rem] leading-[1.6] text-body">
                    One line on what this teacher loves about the age group they work
                    with.
                  </p>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem className="flex flex-col rounded-[0.875rem] border border-gold-line bg-gold-soft px-[1.625rem] py-6">
              <div className="mb-4 self-start">
                <AmberTag>To confirm</AmberTag>
              </div>
              <p className="m-0 font-sans text-[0.9rem] leading-[1.65] text-gold-ink">
                Names, roles, portraits and one line each. Qualifications only where
                the school can verify them — an unverified teaching credential on a
                school website is a real liability.
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </Section>

      <Section bg="bg-ink" className="md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[3.75rem]">
          <div>
            <SplitHeading
              lines={["How our teachers keep learning"]}
              className="mb-5 font-serif text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.12] font-light tracking-[-0.02em] text-cream"
            />
            <Reveal delay={0.08}>
              <p className="mb-[1.125rem] max-w-[54ch] font-sans text-[1.03rem] leading-[1.72] text-cream/80 md:text-[1.09rem]">
                Canvas staff receive ongoing training and support. Early-years
                practice moves — what we understood about how children learn to read,
                or manage frustration, is not what it was a decade ago — and teachers
                need time and backing to keep up with it.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="m-0 max-w-[54ch] font-sans text-[0.97rem] leading-[1.7] text-cream/60">
                Specific training programmes, frequency and providers to be confirmed
                by the school, so this section can name them rather than gesture at
                them.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-cream/16 bg-plum-mid px-9 py-[2.125rem]">
              <h2 className="mb-3 font-serif text-[1.44rem] leading-[1.18] text-gold md:text-[1.625rem]">
                Interested in joining Canvas?
              </h2>
              <p className="mb-6 font-sans text-[0.97rem] leading-[1.7] text-cream/78">
                We are always glad to hear from people who want to work with young
                children — teaching and support roles alike.
              </p>
              <Button href="/careers" variant="gold" size="md" magnetic>
                See Careers at Canvas
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>
    </main>
  );
}
