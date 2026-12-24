"use client";

import { useSyncExternalStore } from "react";
import { CAFE_TIME_ZONE, hours } from "./content";

// The current minute, re-read every 30s so the status flips at opening and
// closing time without a reload. The static HTML renders nothing (server
// snapshot is null), so hydration always matches.
const subscribe = (tick: () => void) => {
  const id = window.setInterval(tick, 30_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000);

export function useCafeMinute() {
  return useSyncExternalStore(subscribe, minuteNow, () => null);
}

const fmt = new Intl.DateTimeFormat("en-US", { timeZone: CAFE_TIME_ZONE, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" });
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Weekday (0 = Sunday) and minutes after midnight, on the café's clock. */
export function cafeTime(minute: number) {
  const parts = fmt.formatToParts(new Date(minute * 60_000));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: DAYS.indexOf(get("weekday")), mins: Number(get("hour")) * 60 + Number(get("minute")) };
}

export const hoursFor = (day: number) => hours.find((h) => h.on.includes(day))!;

/** "6:30", "3:00": the café writes times on the 12-hour clock without am/pm. */
export function clock(mins: number) {
  const h = Math.floor(mins / 60) % 12 || 12;
  return `${h}:${String(mins % 60).padStart(2, "0")}`;
}

const BUNS_OUT = 7 * 60 + 15;
const BUNS_GONE = 10 * 60;

export type CafeStatus = { headline: string; detail: string | null; day: number };

export function cafeStatus(minute: number): CafeStatus {
  const { day, mins } = cafeTime(minute);
  const today = hoursFor(day);
  const weekday = day >= 1 && day <= 5;
  const buns = !weekday ? null : mins < BUNS_OUT ? "Cardamom buns out at 7:15" : mins < BUNS_GONE ? "Cardamom buns are out now" : null;

  if (mins < today.open) return { headline: `Opens today at ${clock(today.open)}`, detail: buns, day };
  if (mins < today.close) return { headline: `Open now, until ${clock(today.close)}`, detail: buns, day };
  // Open every day, so after closing it's always tomorrow.
  return { headline: "Closed for today", detail: `Opens tomorrow at ${clock(hoursFor((day + 1) % 7).open)}`, day };
}
