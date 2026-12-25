"use client";
import { usePathname } from "next/navigation";
import { MOCKS } from "./routes";

export function MockSwitcher() {
  const path = usePathname().replace(/\/$/, "");
  const i = MOCKS.findIndex((m) => m.href === path);
  const prev = MOCKS[(i - 1 + MOCKS.length) % MOCKS.length], next = MOCKS[(i + 1) % MOCKS.length];
  const link = "shrink-0 rounded-full px-3 py-1.5 whitespace-nowrap hover:bg-white/15";
  return (
    <nav aria-label="SaaS concepts" className="fixed right-3 bottom-3 z-[100] flex items-center gap-1 rounded-full bg-[#111] p-1.5 font-sans text-[13px] font-semibold text-white shadow-[0_8px_24px_rgb(0_0_0/0.35)]">
      <a href="/saas" className={link}>All</a>
      {i >= 0 && <>
        <a href={prev.href} className={link} aria-label={`Previous: ${prev.name}`}>←</a>
        <span className="rounded-full bg-white px-3 py-1.5 text-[#111] tabular-nums">{i + 1} {MOCKS[i].name}</span>
        <a href={next.href} className={link} aria-label={`Next: ${next.name}`}>→</a>
      </>}
    </nav>
  );
}
