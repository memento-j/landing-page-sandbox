"use client";

import { useSyncExternalStore } from "react";
import { hours } from "./content";

const noop = () => () => {};

// Today's hours, worked out in the visitor's browser. The static HTML has
// nothing here (server snapshot is null), so hydration always matches.
export function TodayLine({ className = "", ...rest }: { className?: string; "data-m"?: string }) {
  const day = useSyncExternalStore(noop, () => new Date().getDay(), () => null);
  if (day === null) return null;
  const weekday = day >= 1 && day <= 5;
  const time = weekday ? hours[0].time : day === 6 ? hours[1].time : hours[2].time;
  return (
    <p className={className} {...rest}>
      <span className="font-semibold">Open today {time}</span>
      {weekday && (
        <>
          <br />
          Cardamom buns out at 7:15
        </>
      )}
    </p>
  );
}
