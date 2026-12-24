import type { CSSProperties } from "react";
import { display } from "./fonts";
import { Hero, Footer, SiteHeader } from "./Hero";
import { SignOff } from "./SignOff";
import { CafeMap } from "./CafeMap";
import { TheRoom } from "./TheRoom";
import { HoursTable } from "./HoursTable";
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
      <a href="#main" className="sr-only z-50 bg-[#22211F] px-4 py-3 font-semibold text-[#F4F2EC] focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
      <Hero />

      {/* 2-5. Pinned menu | the room, one scene per screen */}
      <div className="lg:grid lg:grid-cols-12">
        <section id="menu" className="bg-[#F4F2EC] lg:col-span-5">
          <div className="px-5 py-20 md:px-10 lg:flex lg:flex-col lg:py-10 lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:top-0 lg:[@media(min-height:700px)]:h-svh lg:[@media(min-height:700px)]:justify-center-safe">
            <h2 className={`${h2} text-[40px] md:text-[52px]`}>The menu</h2>
            <ul className="mt-8" data-m-reveal="">
              {menu.map((m) => (
                <li key={m.name} className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-[#B5B1A8] py-3">
                  <span className={`${display.className} text-[22px] font-semibold leading-tight`}>{m.name}</span>
                  <span className={`${display.className} text-[22px] font-semibold leading-tight tabular-nums`}>${m.price}</span>
                  <span className="col-span-2 text-[15px] leading-[1.4] text-[#4A4843]">{m.note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] text-[#4A4843]">Thursdays: rhubarb buns from 7:15, while they last.</p>
          </div>
        </section>

        <TheRoom />
      </div>

      {/* 6. When to come: the day drawn to scale on cardamom */}
      <section id="morning" data-m="day" data-m-reveal="" className="bg-[#5F6E45] px-5 py-20 text-[#F4F2EC] md:px-10 md:py-24">
        <h2 className={`${h2} text-[40px] md:text-[56px]`}>When to come</h2>
        <p className="mt-3 max-w-[52ch]"><span className="lg:hidden">Weekday times.</span><span className="hidden lg:inline">A weekday, drawn to scale.</span> On weekends we open at {hours[1].time.split(" ")[0]} on Saturday and {hours[2].time.split(" ")[0]} on Sunday.</p>

        {/* Phones and tablets: a plain list */}
        <ol className="relative mt-10 lg:hidden">
          {morning.map((r) => (
            <li key={r.time} data-m="day-item-m" className="grid grid-cols-[5rem_1fr] gap-4 border-t border-[#7E8B66] py-4">
              <span data-m="day-time" className={`${display.className} text-[24px] font-bold tabular-nums`}>{r.time}</span>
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
                  <span data-m="day-time" className={`${display.className} text-[44px] font-bold leading-none tabular-nums`}>{r.time}</span>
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
          <HoursTable />
          <address className="mt-8 max-w-[44ch] not-italic">
            {cafe.address}
            <span className="mt-2 block">{cafe.directions}</span>
            {/* Phones: one big call button. Wider screens: the number as text. */}
            <span className="mt-8 block md:hidden">
              <a href={cafe.phoneHref} className={button}>Call the café</a>
            </span>
            <span className="mt-6 hidden md:block">
              Call us on <a href={cafe.phoneHref} className={`${display.className} text-[22px] font-semibold underline underline-offset-4`}>{cafe.phone}</a>
            </span>
          </address>
        </div>
        <div className="grid content-start gap-12 px-5 py-20 md:px-10 lg:col-span-7 lg:py-24">
          <CafeMap />
          <div>
            <h3 className={`${display.className} text-[24px] font-bold`}>Before you come</h3>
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

      <SignOff />
      </main>
      <Footer className="text-[#4A4843]" />
      <Motion />
    </>
  );
}
