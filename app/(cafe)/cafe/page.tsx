import type { CSSProperties } from "react";
import { display } from "../_lib/fonts";
import { Hero, Footer } from "../_lib/Hero";
import { CafeMap } from "../_lib/CafeMap";
import { Bench, Counter, Detail } from "../_lib/photos";
import { button } from "../_lib/ui";
import { cafe, menu, morning, space, story, regulars, beforeYouCome, hours } from "../_lib/content";

// Kestle, "The counter". On wide screens the menu stays pinned on the left,
// like the board behind the counter, while the room scrolls past on the
// right (position: sticky, no animation). The page closes with the same
// paper column, this time holding the hours. Phones get one column.
// Colors: concrete #D8D5CE, ink #22211F, cardamom #5F6E45, paper #F4F2EC.
// One corner style (square) and one line style (1px hairline).

const h2 = `${display.className} font-bold leading-[0.95] tracking-[-0.02em]`;
const who = (name: string) => regulars.find((r) => r.who.startsWith(name))!;

// Regulars are pinned to the part of the room they talk about.
function Regular({ name, large = false, className = "" }: { name: string; large?: boolean; className?: string }) {
  const r = who(name);
  return (
    <figure className={className}>
      <blockquote
        className={
          large
            ? `${display.className} text-[26px] font-semibold leading-[1.15] tracking-[-0.01em] md:text-[32px]`
            : "text-[19px] leading-[1.45]"
        }
      >
        &ldquo;{r.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-2 text-[15px] text-[#5A5751]">{r.who} (placeholder review)</figcaption>
    </figure>
  );
}

// "When to come" on a clock-true line: 6:30 at the left, 3:00 at the right,
// each moment placed where it falls in the day. Labels alternate above and
// below the line so neighbours never collide.
const DAY_START = 6.5; // 6:30
const DAY_END = 15; // 3:00
function toHours(t: string) {
  const [h, m] = t.split(":").map(Number);
  return (h < 6 ? h + 12 : h) + m / 60;
}

export default function CafePage() {
  return (
    <>
      <Hero />

      {/* 2-5. Pinned menu | the room, the building and the regulars */}
      <div className="lg:grid lg:grid-cols-12">
        <section id="menu" className="bg-[#F4F2EC] lg:col-span-5">
          <div className="px-5 py-20 md:px-10 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-10">
            <h2 className={`${h2} text-[40px] md:text-[52px]`}>The menu</h2>
            <ul className="mt-8">
              {menu.map((m) => (
                <li key={m.name} className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-[#B5B1A8] py-3">
                  <span className={`${display.className} text-[22px] font-semibold leading-tight`}>{m.name}</span>
                  <span className={`${display.className} text-[22px] font-semibold tabular-nums`}>${m.price}</span>
                  <span className="col-span-2 text-[15px] leading-[1.4] text-[#4A4843]">{m.note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] text-[#4A4843]">Specials change through the week.</p>
          </div>
        </section>

        <div className="grid gap-16 px-5 py-20 md:gap-24 md:px-10 lg:col-span-7 lg:py-24">
          {/* The bench, with the night-shift regular who sits on it */}
          <section className="grid gap-6">
            <Bench sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5] md:aspect-[5/6]" />
            <div className="grid gap-8 md:grid-cols-7 md:gap-6">
              <div className="md:col-span-4">
                <h2 className={`${h2} text-[32px] md:text-[44px]`}>{space.title}</h2>
                <p className="mt-4 max-w-[50ch]">{space.body}</p>
              </div>
              <Regular name="Sam" className="md:col-span-3 md:self-end" />
            </div>
          </section>

          {/* The counter, with the driver whose tea is poured before they're in */}
          <section className="grid gap-8">
            <div className="grid gap-6">
              <Counter sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2]" />
              <Regular name="Dee" large className="max-w-[36ch] md:ml-[28%]" />
            </div>
            <div>
              <h2 className={`${h2} text-[36px] md:text-[56px]`}>{story.title}</h2>
              <div className="mt-6">
                {story.body.map((p) => (
                  <p key={p} className="mb-5 max-w-[56ch] text-[18px]">{p}</p>
                ))}
              </div>
            </div>
          </section>

          {/* The bun, with the dog who gets the corner of it */}
          <section className="grid gap-8 md:grid-cols-7 md:gap-6">
            <Detail sizes="(min-width: 1024px) 20vw, (min-width: 768px) 40vw, 66vw" className="aspect-square w-2/3! md:col-span-3 md:w-full!" />
            <Regular name="Priya" className="md:col-span-4 md:self-end" />
          </section>
        </div>
      </div>

      {/* 6. When to come: the day drawn to scale on cardamom */}
      <section id="morning" className="bg-[#5F6E45] px-5 py-20 text-[#F4F2EC] md:px-10 md:py-24">
        <h2 className={`${h2} text-[40px] md:text-[56px]`}>When to come</h2>
        <p className="mt-3 max-w-[52ch]"><span className="lg:hidden">Weekday times.</span><span className="hidden lg:inline">A weekday, drawn to scale.</span> At the weekend we open at {hours[1].time.split(" ")[0]} on Saturday and {hours[2].time.split(" ")[0]} on Sunday.</p>

        {/* Phones and tablets: a plain list */}
        <ol className="mt-10 lg:hidden">
          {morning.map((r) => (
            <li key={r.time} className="grid grid-cols-[5rem_1fr] gap-4 border-t border-[#7E8B66] py-4">
              <span className={`${display.className} text-[24px] font-bold tabular-nums`}>{r.time}</span>
              <span>{r.text}</span>
            </li>
          ))}
        </ol>

        {/* Wide screens: one line from 6:30 to 3:00 */}
        <div className="relative mt-16 hidden h-[340px] lg:block">
          <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-[#F4F2EC]" />
          <ol>
            {morning.map((r, i) => {
              const pos = ((toHours(r.time) - DAY_START) / (DAY_END - DAY_START)) * 100;
              const above = i % 2 === 0;
              const last = i === morning.length - 1;
              const style: CSSProperties = last ? { right: `${100 - pos}%` } : { left: `${pos}%` };
              return (
                <li key={r.time} style={style} className={`absolute flex w-[15rem] ${above ? "bottom-1/2 flex-col pb-5" : "top-1/2 flex-col-reverse pt-5"} ${last ? "items-end text-right" : ""}`}>
                  <span className={`${display.className} text-[44px] font-bold leading-none tabular-nums`}>{r.time}</span>
                  <span className={`text-[16px] leading-[1.45] ${above ? "mt-3" : "mb-3"}`}>{r.text}</span>
                  <span aria-hidden="true" className={`absolute h-5 w-px bg-[#F4F2EC] ${last ? "right-0" : "left-0"} ${above ? "bottom-0" : "top-0"}`} />
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 7-8. Hours in the same paper column as the menu, map beside it */}
      <section id="visit" className="lg:grid lg:grid-cols-12">
        <div className="bg-[#F4F2EC] px-5 py-20 md:px-10 lg:col-span-5 lg:py-24">
          <h2 className={`${h2} text-[40px] md:text-[52px]`}>Hours &amp; directions</h2>
          <table className="mt-8 w-full border-collapse">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {hours.map((h) => (
                <tr key={h.days} className="border-t border-[#B5B1A8]">
                  <th scope="row" className={`${display.className} py-3 pr-4 text-left text-[22px] font-semibold`}>{h.days}</th>
                  <td className={`${display.className} py-3 text-right text-[22px] font-semibold tabular-nums`}>{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <address className="mt-8 not-italic">
            {cafe.address}<br />
            {cafe.stop}.<br />
            <a href={cafe.phoneHref} className="underline underline-offset-4">{cafe.phone}</a>
          </address>
          <div className="mt-8">
            <a href={cafe.phoneHref} className={button}>Call the café</a>
          </div>
        </div>
        <div className="grid content-start gap-12 px-5 py-20 md:px-10 lg:col-span-7 lg:py-24">
          <CafeMap />
          <div>
            <h2 className={`${display.className} text-[24px] font-bold`}>Before you come</h2>
            <dl className="mt-4">
              {beforeYouCome.map((b) => (
                <div key={b.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-[#B5B1A8] py-3">
                  <dt className="font-semibold">{b.label}</dt>
                  <dd>{b.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Footer className="text-[#4A4843]" />
    </>
  );
}
