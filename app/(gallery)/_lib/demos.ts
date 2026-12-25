export type Demo = {
  slug: string;
  name: string;
  kind: string; // what kind of business, in plain words
  href: string; // relative: the demo lives on this site
  about: string;
  built: string[]; // what is notable in the build
  stack: string;
  image: { base: string; widths: number[]; size: [number, number]; alt: string };
};

// One entry per demo, newest first. Only real, working demos go here.
export const demos: Demo[] = [
  {
    slug: "trailhead",
    name: "Trailhead",
    kind: "Software for mountain guides",
    href: "/trailhead",
    about: "A made-up app that handles bookings, waivers, kit lists and the day plan for guides, so all they pack on the morning is the rope. The page sells it to guides who'd rather be outside.",
    built: [
      "An elevation profile that re-times the whole day for a relaxed, steady or fit group",
      "A waiver tracker that chases missing guests, and a kit list that prices hire gear",
      "A ridge-line film that first shows only through the letters of the name, then fills the screen as you scroll",
    ],
    stack: "Next.js · TypeScript · Tailwind · Higgsfield (film and stills)",
    image: {
      base: "/media/gallery/trailhead-hero",
      widths: [800, 1600],
      size: [1600, 1000],
      alt: "The Trailhead home page: the word TRAILHEAD in giant condensed letters on cream paper, with a film of snowy peaks at sunrise showing through the letters.",
    },
  },
  {
    slug: "kestle",
    name: "Kestle",
    kind: "Neighborhood café",
    href: "/cafe",
    about: "Coffee and cardamom buns in an old tram ticket office. The site covers the menu, the room, when to come and how to find it.",
    built: [
      "A day drawn to scale that runs as you scroll, punching a hole at each time it passes",
      "Open or closed right now, worked out on the café's own clock",
      "Blinds that lift off the hero film on load, and a logo punched in dot by dot",
    ],
    stack: "Next.js · TypeScript · Tailwind · Lenis · Higgsfield (film and photos)",
    image: {
      base: "/media/gallery/kestle-window",
      widths: [800, 1600],
      size: [1600, 1000],
      alt: "The Kestle home page: the café name and a Coffee at the window bench line over a sunlit room with a long oak bench by tall black-framed windows.",
    },
  },
];
