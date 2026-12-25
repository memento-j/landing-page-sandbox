"use client";
import { Archivo } from "next/font/google";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { PORTFOLIO_URL } from "../../(gallery)/_lib/site";
import { wrapX } from "./kit";
import { COPY, PROFILE, fmt, profilePath, type usePace } from "./shared";

/*
 * Trailhead brand
 * ---------------
 * Idea: the trail blaze. Alpine paths are waymarked with painted stripes on
 * rocks and posts; the hero dives into the I of TRAILHEAD, so the brand's I
 * is a blaze: an ink stem with an alpenglow band across its middle.
 *
 *   Wordmark  TRAILHEAD, Archivo Black at width 62, with the blaze I
 *   Mark      the blaze stem on an ink tile (favicon: /media/trailhead/mark.svg)
 *   Colour    paper #F2EEE6 · ink #14213D · alpenglow #EE5A2C (actions only)
 *             · sky #A9C8DD · pine #24452E
 *   Type      Archivo. Display: Black, uppercase, width 62-70, tight leading.
 *             Body: Medium 17-19px, width 100.
 *   Motifs    the dashed trail line (routes, progress), the blaze (waymarks,
 *             done states), the ticket stamp (signed forms)
 *   Voice     plain words from the hill, talking to the guide as "you"
 */
export const font = Archivo({ subsets: ["latin"], display: "swap", axes: ["wdth"] });
export const C = { paper: "#F2EEE6", ink: "#14213D", glow: "#EE5A2C", sky: "#A9C8DD", pine: "#24452E" };
export const cond = (w: number) => ({ fontVariationSettings: `'wdth' ${w}` });
export const DISPLAY = "font-black uppercase leading-[0.9] tracking-[-0.02em]";
export const ease = "cubic-bezier(0.16,1,0.3,1)";

// smoothstep: 0 before a, 1 after b, eased in between
export const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Runs fn on the next frame after any scroll or resize (and once at start). Returns the cleanup. */
export function onScrollFrame(fn: () => void) {
  let raf = requestAnimationFrame(() => { raf = 0; fn(); });
  const on = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; fn(); }); };
  addEventListener("scroll", on, { passive: true });
  addEventListener("resize", on);
  return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
}

/**
 * One-shot "has this come into view" state. Starts as "idle" (fully visible,
 * so the page reads without JavaScript), becomes "wait" only for elements
 * still below the fold, then "in" once they scroll into view.
 */
export type Seen = "idle" | "wait" | "in";
export function useSeen<T extends Element>(margin = "0px 0px -18% 0px") {
  const ref = useRef<T>(null);
  const [state, setState] = useState<Seen>("idle");
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let io: IntersectionObserver | undefined;
    const raf = requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < innerHeight * 0.82) return;
      setState("wait");
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState("in"); io?.disconnect(); } }, { rootMargin: margin });
      io.observe(el);
    });
    return () => { cancelAnimationFrame(raf); io?.disconnect(); };
  }, [margin]);
  return [ref, state] as const;
}

/** The blaze: an ink (currentColor) stem with an alpenglow band. Used as the I of the wordmark. */
function Stem({ paint = "idle", band = C.glow }: { paint?: Seen; band?: string }) {
  const hidden = paint === "wait";
  return (
    <span aria-hidden="true" className="relative mx-[0.035em] inline-block h-[0.692em] w-[0.2em] bg-current align-baseline">
      <span className="absolute inset-x-0 top-[33%] h-[34%]" style={{ background: band, clipPath: hidden ? "inset(0 100% 0 0)" : "inset(0 0 0 0)", transition: `clip-path 900ms ${ease} 250ms` }} />
    </span>
  );
}

/** TRAILHEAD with the blaze I. Size it with font-size; colour with text colour. */
export function Wordmark({ className = "", style, paint, band }: { className?: string; style?: CSSProperties; paint?: Seen; band?: string }) {
  return (
    <span role="img" aria-label="Trailhead" className={`inline-block font-black whitespace-nowrap uppercase leading-none ${font.className} ${className}`} style={{ ...cond(62), letterSpacing: "-0.01em", ...style }}>
      <span aria-hidden="true">TRA</span><Stem paint={paint} band={band} /><span aria-hidden="true">LHEAD</span>
    </span>
  );
}

/** The mark on its own: the blaze stem on an ink tile. */
export function Mark({ className = "", tile = C.ink, stem = C.paper, band = C.glow }: { className?: string; tile?: string; stem?: string; band?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={tile} />
      <rect x="25" y="12" width="14" height="40" rx="1.5" fill={stem} />
      <rect x="25" y="25.5" width="14" height="13" fill={band} />
    </svg>
  );
}

/** Copy shared by every layout below the hero. */
export const S = {
  plan: { h: "Your group's pace. Your day, timed.", p: "Draw the route once. Trailhead times every leg for the group you're taking and tells you when to turn back. Try it on this sample route:" },
  rope: { h: "All you pack is the rope.", p: "By the morning of the trip, the bookings, forms and kit lists are done. You bring the rope." },
  forms: { h: "Signed before the trailhead.", p: "Guests sign the waiver and the medical form on their phone when they book. Trailhead chases whoever hasn't." },
  guide: { h: "Turn around on time.", p: "On the day, your phone has the plan, the guest list and emergency contacts, and it all works without signal. Your turnaround time sits at the top." },
  kit: { h: "No trainers on the glacier.", p: "Every trip has its own kit list, sent with the booking. Guests tick off what they own and hire the rest from you." },
  season: { h: "Every place booked and paid.", p: "Guests pick a date and pay their deposit on your booking page. When a trip fills, new guests join a waiting list. If someone cancels, the next guest gets a text." },
  faq: "Questions guides ask.",
};

/**
 * Brand bar: slides in once the hero has scrolled away. The dashed line along
 * its bottom is the trail; the alpenglow part is how far down the page you are.
 */
export function BrandBar() {
  const [on, setOn] = useState(false);
  const walked = useRef<HTMLSpanElement>(null);
  useEffect(() => onScrollFrame(() => {
    const hero = document.querySelector("[data-hero]");
    setOn(hero ? hero.getBoundingClientRect().bottom < 72 : scrollY > innerHeight);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (walked.current) walked.current.style.clipPath = `inset(0 ${100 - (max > 0 ? Math.min(1, scrollY / max) : 0) * 100}% 0 0)`;
  }), []);
  return (
    <div inert={!on} className={`fixed inset-x-0 top-0 z-40 bg-[#F2EEE6]/95 text-[#14213D] backdrop-blur-sm transition-transform duration-500 ${on ? "translate-y-0" : "-translate-y-full"}`} style={{ transitionTimingFunction: ease }}>
      <div className={`${wrapX} flex h-14 items-center justify-between gap-4`}>
        <a href="#top" aria-label="Trailhead, back to the top" className="rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14213D]"><Wordmark className="text-[26px]" /></a>
        <a href="#start" className="rounded-full bg-[#EE5A2C] px-5 py-2 text-[14px] font-extrabold whitespace-nowrap text-[#14213D] uppercase transition-colors hover:bg-[#14213D] hover:text-white">{COPY.cta}</a>
      </div>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: `repeating-linear-gradient(90deg, ${C.ink}33 0 10px, transparent 10px 18px)` }}>
        <span ref={walked} className="absolute inset-0" style={{ background: `repeating-linear-gradient(90deg, ${C.glow} 0 10px, transparent 10px 18px)`, clipPath: "inset(0 100% 0 0)" }} />
      </span>
    </div>
  );
}

/** Footer: the wordmark across the full width; its blaze paints in as it arrives. */
export function BrandFooter({ className = "bg-[#14213D] text-[#F2EEE6]" }: { className?: string }) {
  const [ref, seen] = useSeen<HTMLElement>("0px 0px -10% 0px");
  return (
    <footer ref={ref} className={`overflow-hidden ${className}`}>
      <div className={`${wrapX} pt-16 md:pt-24`}>
        <Wordmark paint={seen} className="block text-[min(calc((100vw-40px)/4.2),480px)] md:text-[min(calc((100vw-80px)/4.2),480px)]" />
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-4 border-t border-current/20 py-8 text-[14px] opacity-80">
          <p><span className="font-bold">Trailhead</span> is a made-up product for a design demo.</p>
          <a href={PORTFOLIO_URL} className="underline decoration-1 underline-offset-4 hover:decoration-2">Concept project by Julian</a>
        </div>
      </div>
    </footer>
  );
}

/**
 * Elevation profile of the sample route, timed at the chosen pace. Phones get
 * a narrower drawing so the times stay readable. The dashed trail draws itself
 * in when the chart scrolls into view.
 */
/** quiet: a light version for paper backgrounds (inherits the text colour; the summit time in deep alpenglow). */
export function ProfileChart({ plan, className = "", noteClass = "", quiet = false }: { plan: ReturnType<typeof usePace>; className?: string; noteClass?: string; quiet?: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const id = useId();
  const draw = (w: number, cls: string) => {
    const { X, Y, line, area } = profilePath(w, 520, { x: 0, top: 120, bottom: 0 });
    return (
      <svg viewBox={`0 0 ${w} 520`} className={`block w-full ${cls}`} aria-hidden="true">
        <defs><mask id={`${id}-${w}`} maskUnits="userSpaceOnUse" x="0" y="0" width={w} height="520"><path d={line} fill="none" stroke="white" strokeWidth="14" pathLength={1} strokeDasharray="1" strokeDashoffset={seen === "wait" ? 1 : 0} style={{ transition: `stroke-dashoffset 1800ms ${ease}` }} /></mask></defs>
        <path d={area} fill={quiet ? "currentColor" : C.ink} fillOpacity={quiet ? 0.07 : 1} />
        <path d={line} fill="none" stroke={quiet ? "currentColor" : C.paper} strokeWidth={quiet ? 3 : 4} strokeDasharray="12 10" mask={`url(#${id}-${w})`} />
        {PROFILE.map(([k, m], i) => (i % 2 === 1 || i === 5) && i !== 9 && (
          <g key={i} className={font.className}>
            <circle cx={X(k)} cy={Y(m)} r={i === 5 ? 12 : 7} fill={C.paper} stroke={quiet ? "currentColor" : C.ink} strokeWidth="3" />
            <text x={X(k)} y={Y(m) - 28} textAnchor="middle" fontSize={quiet ? (i === 5 ? 52 : 32) : i === 5 ? 66 : 36} fontWeight={quiet ? 800 : 900} fill={quiet ? (i === 5 ? "#C2410C" : "currentColor") : i === 5 ? C.paper : C.ink} style={cond(quiet ? 80 : 70)}>{fmt(plan.times[i])}</text>
          </g>
        ))}
      </svg>
    );
  };
  return (
    <div ref={ref} className={className}>
      <div role="img" aria-label={`Elevation profile of the sample route. Start 7:30, summit at ${fmt(plan.summitAt)}, back at the car at ${fmt(plan.downAt)}.`}>
        {draw(820, "md:hidden")}
        {draw(1600, "max-md:hidden min-[100rem]:hidden")}
        {draw(2400, "hidden min-[100rem]:block")}
      </div>
      <p aria-live="polite" className={`mt-5 text-[18px] ${quiet ? "font-semibold" : "font-bold"} ${noteClass}`}>{plan.note}</p>
    </div>
  );
}
