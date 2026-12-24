import type { ReactNode } from "react";
import { display } from "./fonts";
import { Bench, Counter, Detail } from "./photos";
import { space, story, regulars } from "./content";

// The scrolling column beside the pinned menu: one scene per screen.
// Every photo gets the same frame (58% of the screen height, full column
// width). Underneath, every scene uses the same 7-column grid: the heading
// on its own row, then the text (cols 1-4) and a regular (cols 5-7)
// starting on the same line. So the photo, heading, text and quote edges
// line up within a scene and from one scene to the next.

const heading = `${display.className} text-[28px] font-bold leading-[1.05] tracking-[-0.015em] md:text-[36px]`;
const col = "(min-width: 1024px) 52vw, 100vw";
const frame = "aspect-[4/3] lg:aspect-auto lg:h-[58svh]!";

type Scene = { photo: ReactNode; title: string; body: string[]; regular: string };

const scenes: Scene[] = [
  {
    photo: <Bench sizes={col} className={`${frame} object-[50%_70%]`} />,
    title: space.title,
    body: [space.body],
    regular: "Sam",
  },
  {
    photo: <Counter sizes={col} className={frame} />,
    title: story.title,
    body: story.body,
    regular: "Dee",
  },
  {
    photo: <Detail sizes={col} className={frame} />,
    title: "Cardamom buns from 7:15",
    body: ["They come out of the oven at 7:15 and are usually gone by 10. Ask for one from the middle of the tray."],
    regular: "Priya",
  },
];

export function TheRoom() {
  return (
    <div className="px-5 py-12 md:px-10 lg:col-span-7 lg:py-0">
      {scenes.map((s) => {
        const r = regulars.find((x) => x.who.startsWith(s.regular))!;
        return (
          <section key={s.title} className="grid content-center gap-8 py-8 lg:min-h-svh lg:py-10">
            {s.photo}
            <div className="grid gap-x-6 gap-y-4 md:grid-cols-7">
              <h2 className={`${heading} md:col-span-7 md:max-w-[18ch]`}>{s.title}</h2>
              <div className="md:col-span-4">
                {s.body.map((p) => (
                  <p key={p} className="mb-4 max-w-[52ch] last:mb-0">{p}</p>
                ))}
              </div>
              <figure className="mt-4 md:col-span-3 md:mt-0">
                <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-2 text-[15px] text-[#4A4843]">{r.who} (placeholder review)</figcaption>
              </figure>
            </div>
          </section>
        );
      })}
    </div>
  );
}
