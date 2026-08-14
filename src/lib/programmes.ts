import type { PhotoId } from "@/lib/photos";

/**
 * Programme stubs.
 *
 * Names, age ranges, timings and descriptions are CMS fields awaiting real
 * data from the school — the design is explicit that nothing may be borrowed
 * from another preschool. Each entry drives one /programmes/[slug] page from
 * the shared template.
 */
export type Programme = {
  slug: string;
  /** Placeholder display name until the school supplies real ones. */
  name: string;
  ordinal: string;
  photo: PhotoId;
  /** Index-page blurb (placeholder). */
  blurb: string;
  next: string | null;
};

export const programmes: Programme[] = [
  {
    slug: "programme-01",
    name: "Programme 01",
    ordinal: "01",
    photo: "hp-3",
    blurb:
      "Two or three sentences on what this stage is for, written for a parent deciding whether their child is ready.",
    next: "programme-02",
  },
  {
    slug: "programme-02",
    name: "Programme 02",
    ordinal: "02",
    photo: "hp-4",
    blurb:
      "Alternating the image side keeps a list of four cards from reading as a table.",
    next: "programme-03",
  },
  {
    slug: "programme-03",
    name: "Programme 03",
    ordinal: "03",
    photo: "hp-5",
    blurb: "Two or three sentences on what this stage is for.",
    next: "programme-04",
  },
  {
    slug: "programme-04",
    name: "Programme 04",
    ordinal: "04",
    photo: "hp-6",
    blurb:
      "The last card also points at what comes after Canvas, since school readiness is what parents at this stage are asking about.",
    next: null,
  },
];

export const programmeBySlug = (slug: string) =>
  programmes.find((p) => p.slug === slug);
