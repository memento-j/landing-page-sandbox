"use client";

import { display } from "./fonts";
import { hours } from "./content";
import { cafeTime, useCafeMinute } from "./cafeClock";

// The opening hours, with today's row marked once the browser knows the
// day (on the café's clock). Before that it renders unmarked, matching the
// static HTML.
export function HoursTable() {
  const minute = useCafeMinute();
  const day = minute === null ? null : cafeTime(minute).day;
  return (
    <table className="mt-8 w-full border-collapse" data-m-reveal="">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {hours.map((h) => {
          const today = day !== null && h.on.includes(day);
          return (
            <tr key={h.days} className="border-t border-[#B5B1A8]">
              <th scope="row" className={`${display.className} py-3 pr-4 text-left align-top text-[22px] font-semibold sm:align-middle`}>
                {h.days}
                {today && <span className="block text-[15px] font-semibold text-[#5F6E45] sm:ml-3 sm:inline sm:align-middle">Today</span>}
              </th>
              <td className={`${display.className} whitespace-nowrap py-3 text-right align-top text-[22px] font-semibold tabular-nums sm:align-middle`}>{h.time}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
