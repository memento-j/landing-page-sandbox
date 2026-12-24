import type { CSSProperties } from "react";
import { display } from "./fonts";
import { Hero, Footer } from "./Hero";
import { CafeMap } from "./CafeMap";
import { TheRoom } from "./TheRoom";
import { Motion, MotionBoot } from "./Motion";
import { button } from "./ui";
import { cafe, menu, morning, beforeYouCome, hours } from "./content";

// Kestle, "The counter". On wide screens the menu stays pinned on the left,
// like the board behind the counter, while the room scrolls past on the
// right (position: sticky, no animation). The page closes with the same
// paper column, this time holding the hours. Phones get one column.
// Colors: concrete #D8D5CE, ink #22211F, cardamom #5F6E45, paper #F4F2EC.
// One corner style (square) and one line style (1px hairline).

const h2 = `${display.className} font-bold leading-[0.95] tracking-[-0.02em]`;
// "When to come" on a clock-true line: 6:30 at the left, 3:00 at the right,
// each moment placed where it falls in the day. Labels alternate above and
// below the line so neighbours never collide.
const DAY_START = 6.5; // 6:30
const DAY_END = 15; // 3:00
function toHours(t: string) {
  const [h, m] = t.split(":").map(Number);
  return (h < 6 ? h + 12 : h) + m / 60;
}

export function CafeBody() {
  return (
    <>
      <MotionBoot />
      <Hero />

      {/* 2-5. Pinned menu | the room, one scene per screen */}
      <div className="lg:grid lg:grid-cols-12">
        <section id="menu" className="bg-[#F4F2EC] lg:col-span-5">
          <div className="px-5 py-20 md:px-10 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-10">
            <h2 className={`${h2} text-[40px] md:text-[52px]`}>The menu</h2>
            <ul className="mt-8" data-m-reveal="">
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

        <TheRoom />
      </div>

      {/* 6. When to come: the day drawn to scale on cardamom */}
      <section id="morning" data-m="day" data-m-reveal="" className="bg-[#5F6E45] px-5 py-20 text-[#F4F2EC] md:px-10 md:py-24">
        <h2 className={`${h2} text-[40px] md:text-[56px]`}>When to come</h2>
        <p className="mt-3 max-w-[52ch]"><span className="lg:hidden">Weekday times.</span><span className="hidden lg:inline">A weekday, drawn to scale.</span> At the weekend we open at {hours[1].time.split(" ")[0]} on Saturday and {hours[2].time.split(" ")[0]} on Sunday.</p>

        {/* Phones and tablets: a plain list */}
        <ol className="relative mt-10 lg:hidden">
          {morning.map((r) => (
            <li key={r.time} data-m="day-item-m" className="grid grid-cols-[5rem_1fr] gap-4 border-t border-[#7E8B66] py-4">
              <span className={`${display.className} text-[24px] font-bold tabular-nums`}>{r.time}</span>
              <span>{r.text}</span>
            </li>
          ))}
        </ol>

        {/* Wide screens: one line from 6:30 to 3:00 */}
        <div className="relative mt-16 hidden h-[340px] lg:block">
          <div aria-hidden="true" data-m="day-line" className="absolute inset-x-0 top-1/2 h-px bg-[#F4F2EC]" />
          <div aria-hidden="true" data-m="day-progress" className="hidden" />
          <div aria-hidden="true" data-m="day-sun" className="hidden" />
          <ol>
            {morning.map((r, i) => {
              const pos = ((toHours(r.time) - DAY_START) / (DAY_END - DAY_START)) * 100;
              const above = i % 2 === 0;
              const last = i === morning.length - 1;
              const style: CSSProperties = last ? { right: `${100 - pos}%` } : { left: `${pos}%` };
              return (
                <li key={r.time} data-m="day-item" data-pos={(pos / 100).toFixed(3)} style={style} className={`absolute flex w-[15rem] ${above ? "bottom-1/2 flex-col pb-5" : "top-1/2 flex-col-reverse pt-5"} ${last ? "items-end text-right" : ""}`}>
                  <span className={`${display.className} text-[44px] font-bold leading-none tabular-nums`}>{r.time}</span>
                  <span className={`text-[16px] leading-[1.45] ${above ? "mt-3" : "mb-3"}`}>{r.text}</span>
                  <span aria-hidden="true" data-m="day-tick" className={`absolute h-5 w-px bg-[#F4F2EC] ${last ? "right-0" : "left-0"} ${above ? "bottom-0" : "top-0"}`} />
                  <span aria-hidden="true" data-m="day-hole" className={`absolute hidden ${last ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"} ${above ? "bottom-0 translate-y-1/2" : "top-0 -translate-y-1/2"}`} />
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
          <table className="mt-8 w-full border-collapse" data-m-reveal="">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {hours.map((h) => (
                <tr key={h.days} data-m="hours-row" className="border-t border-[#B5B1A8]">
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
            <a href={cafe.phoneHref} data-m-cta="" className={button}>Call the café</a>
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
      <Motion />
    </>
  );
}
