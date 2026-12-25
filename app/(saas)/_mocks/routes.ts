export type Mock = { href: string; name: string; group: "interactive" | "video"; line: string };

export const MOCKS: Mock[] = [
  { href: "/saas/cuelight", name: "Cuelight", group: "interactive", line: "Show calling for live events. A dark stage your cursor lights, and a GO button." },
  { href: "/saas/glyphhouse", name: "Glyphhouse", group: "interactive", line: "Font licensing for teams. Giant letters swell and narrow around your cursor." },
  { href: "/saas/heft", name: "Heft", group: "interactive", line: "Packing for online shops. Orders drop into the smallest box that fits." },
  { href: "/saas/tidewell", name: "Tidewell", group: "video", line: "Bookings for surf schools. Dawn surf video hero, and a tide chart that books the lesson." },
  { href: "/saas/throw", name: "Throw", group: "video", line: "Studio software for pottery studios. Wheel-throwing video hero, and a kiln that fills." },
  { href: "/trailhead", name: "Trailhead", group: "video", line: "Trips for mountain guides. Ridge-line video hero, and an elevation profile that plans the day." },
];
