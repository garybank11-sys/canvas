/**
 * Photo manifest.
 *
 * Every entry maps one `image-slot` id from the design document to a real
 * asset in /public/photos. The photographs are Unsplash stock standing in for
 * the school's own photography — see PHOTOS.md for the swap list and the
 * per-slot brief that came from the design.
 */
export type Slot = {
  /** Path under /public */
  src: string;
  /** Alt text. Written for a screen reader, not for SEO stuffing. */
  alt: string;
  /** The photographic brief from the design document. */
  brief: string;
  /**
   * Object-position tuned per image so faces survive an aggressive crop.
   * CSS `object-position` syntax.
   */
  position?: string;
};

export const photos = {
  "hp-1": {
    src: "/photos/hp-1.jpg",
    alt: "A teacher sitting on the floor with a small child on her lap, both raising a hand during a group activity",
    brief: "Hero — child mid-activity, teacher just in frame, natural light",
    position: "58% 40%",
  },
  "hp-2": {
    src: "/photos/hp-2.jpg",
    alt: "Two young girls concentrating together over an activity table",
    brief: "Circular crop — two children working together at a table",
    position: "42% 38%",
  },
  "hp-3": {
    src: "/photos/hp-3.jpg",
    alt: "Toddlers playing with wooden toys in a bright playroom",
    brief: "Programme 01 — children of this stage, mid-activity",
  },
  "hp-4": {
    src: "/photos/hp-4.jpg",
    alt: "Young children seated around a low classroom table, working",
    brief: "Programme 02 — children of this stage, mid-activity",
  },
  "hp-5": {
    src: "/photos/hp-5.jpg",
    alt: "Two young girls sitting on the floor, playing together",
    brief: "Programme 03 — children of this stage, mid-activity",
  },
  "hp-6": {
    src: "/photos/hp-6.jpg",
    alt: "A group of children gathered around a desk, concentrating on their work",
    brief: "Programme 04 — children of this stage, mid-activity",
  },
  "hp-7": {
    src: "/photos/hp-7.jpg",
    alt: "A teacher holding up an illustrated picture book to a circle of listening children",
    brief: "Phonics circle — children sounding out words",
    position: "55% 45%",
  },
  "hp-8": {
    src: "/photos/hp-8.jpg",
    alt: "A child climbing a rope net on outdoor play equipment",
    brief: "Outdoor play",
  },
  "hp-9": {
    src: "/photos/hp-9.jpg",
    alt: "Children in school uniform walking along the path to school in the morning",
    brief: "Arrive & settle — arrival at the gate",
  },
  "hp-10": {
    src: "/photos/hp-10.jpg",
    alt: "A teacher leaning in to help children at a hands-on activity table",
    brief: "Explore & discover — hands-on activity table",
  },
  "hp-11": {
    src: "/photos/hp-11.jpg",
    alt: "Children sitting attentively together on a mat, listening",
    brief: "Talk, read & listen — story circle",
  },
  "hp-12": {
    src: "/photos/hp-12.jpg",
    alt: "A boy jumping through a line of hoops during an outdoor activity",
    brief: "Move & play — climbing or running outdoors",
  },
  "hp-13": {
    src: "/photos/hp-13.jpg",
    alt: "A child concentrating on a watercolour painting",
    brief: "Create & express — painting, music or making",
  },
  "hp-14": {
    src: "/photos/hp-14.jpg",
    alt: "Children sitting close together at the end of the school day",
    brief: "Reflect & connect — tidy-up or end-of-day song",
  },
  "hp-15": {
    src: "/photos/hp-15.jpg",
    alt: "Portrait of a smiling woman — placeholder for the principal's photograph",
    brief: "Portrait — Khushboo Gupta, Principal",
    position: "50% 28%",
  },
  "hp-16": {
    src: "/photos/hp-16.jpg",
    alt: "A learning room laid out with small tables and chairs",
    brief: "Learning space — classroom, wide",
  },
  "hp-17": {
    src: "/photos/hp-17.jpg",
    alt: "Pots of paint laid out in wooden trays in the art area",
    brief: "Creative space — art area",
  },
  "hp-18": {
    src: "/photos/hp-18.jpg",
    alt: "Children choosing books from a low bookshelf",
    brief: "Reading corner",
  },
  "hp-19": {
    src: "/photos/hp-19.jpg",
    alt: "A colourful outdoor playground with slides, framed by trees",
    brief: "Outdoor area",
  },
  "hp-20": {
    src: "/photos/hp-20.jpg",
    alt: "Children's drawings pinned in rows across a wall",
    brief: "Children's work displayed on the wall",
  },
  "hp-21": {
    src: "/photos/hp-21.jpg",
    alt: "Candid portrait of a child at school",
    brief: "Candid — child at school, portrait crop",
    position: "50% 32%",
  },
  "hp-22": {
    src: "/photos/hp-22.jpg",
    alt: "A girl painting with a pink brush",
    brief: "Create — child making something",
  },
  "hp-23": {
    src: "/photos/hp-23.jpg",
    alt: "A group of children playing with toys together on the floor",
    brief: "Explore — group activity, landscape",
  },
  "hp-24": {
    src: "/photos/hp-24.jpg",
    alt: "Hand-drawn paper bunting strung across the classroom for an event day",
    brief: "Celebrate — event or festival day",
  },
  "hp-25": {
    src: "/photos/hp-25.jpg",
    alt: "A little girl coming down a green playground slide",
    brief: "Move — physical activity",
  },
  "hp-26": {
    src: "/photos/hp-26.jpg",
    alt: "Wide view of a classroom with children at work",
    brief: "Video still — school walkthrough",
  },
  "hp-cta": {
    src: "/photos/hp-cta.jpg",
    alt: "A large group of children sitting together on the ground, looking up and smiling",
    brief: "Closing banner — children together",
    position: "50% 45%",
  },

  /* ---- Slots introduced by the Round 1/2 subpages ------------------- */
  "ad-1": {
    src: "/photos/ad-1.jpg",
    alt: "An adult and a young child reading through a worksheet together at a school desk",
    brief: "Principal with a parent and child on a school tour",
    position: "50% 40%",
  },
  "lr-7": {
    src: "/photos/lr-7.jpg",
    alt: "Children's bags and hats hanging on a row of hooks",
    brief: "Arrive & settle — hanging up a bag",
  },
  "lr-10": {
    src: "/photos/lr-10.jpg",
    alt: "A child playing a xylophone, with colourful drums behind",
    brief: "Create & express — music or dressing up",
  },
  "pc-gate": {
    src: "/photos/pc-gate.jpg",
    alt: "A parent walking hand in hand with a small child along a tree-lined path",
    brief: "Article hero — a parent and child arriving at school",
    position: "68% 50%",
  },
  "staff-1": {
    src: "/photos/staff-1.jpg",
    alt: "Portrait placeholder for a staff member",
    brief: "Staff portrait — name to be supplied",
    position: "50% 35%",
  },
  "staff-2": {
    src: "/photos/staff-2.jpg",
    alt: "Portrait placeholder for a staff member",
    brief: "Staff portrait — name to be supplied",
    position: "50% 35%",
  },
  "staff-3": {
    src: "/photos/staff-3.jpg",
    alt: "Portrait placeholder for a staff member",
    brief: "Staff portrait — name to be supplied",
    position: "50% 35%",
  },
} as const satisfies Record<string, Slot>;

export type PhotoId = keyof typeof photos;

export const photo = (id: PhotoId): Slot => photos[id];
