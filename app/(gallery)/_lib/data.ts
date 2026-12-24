import { demos } from "./demos";

// Plain, serializable demo data for the page and the live frame.
export const items = demos.map(({ slug, name, kind, href, about, built, stack, image }) => ({
  slug, name, kind, href, about, built, stack, image,
}));
export type Item = (typeof items)[number];

export const srcSet = (i: Item) => i.image.widths.map((w) => `${i.image.base}-${w}.webp ${w}w`).join(", ");
export const src = (i: Item, w = 1600) => `${i.image.base}-${w}.webp`;

export { GITHUB_URL, LINKEDIN_URL, OWNER, PORTFOLIO_URL } from "./site";
