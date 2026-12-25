"use client";
import { useState, useSyncExternalStore, type CSSProperties } from "react";

/* Media ------------------------------------------------------------------ */
const T = "/media/trailhead";
export const STILL_MOBILE = `${T}/trailhead-hero-mobile`;

export function useMedia(q: string) {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(q); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(q).matches,
    () => false,
  );
}
export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");

const playQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const bigQuery = "(min-width: 1700px), (min-width: 1100px) and (min-resolution: 1.5dppx)";

/* One film per page. Its <video> registers here so a pause button anywhere on
   the page (outside the aria-hidden media layer) can control it. */
let filmEl: HTMLVideoElement | null = null;
const filmSubs = new Set<() => void>();
const notifyFilm = () => filmSubs.forEach((f) => f());
const subscribeFilm = (cb: () => void) => { filmSubs.add(cb); return () => { filmSubs.delete(cb); }; };
const registerFilm = (el: HTMLVideoElement | null) => { filmEl = el; notifyFilm(); };

/**
 * The ridge film: 8 s of the group walking the ridge, looping. Phones and
 * reduced-motion visitors get a still instead. Fills its positioned parent.
 */
export function Film({ className = "", position = "50% 60%", style, mobileStill = true }: { className?: string; position?: string; style?: CSSProperties; mobileStill?: boolean }) {
  const canPlay = useMedia(playQuery);
  const src = useMedia(bigQuery) ? `${T}/hero-1440` : `${T}/hero`;
  const fit = { objectPosition: position } as CSSProperties;
  return (
    <div aria-hidden="true" className={`absolute inset-0 overflow-hidden bg-[#C9D2DA] ${className}`} style={style}>
      <picture>
        {mobileStill && <source media="(max-width: 767px)" srcSet={`${STILL_MOBILE}-600.webp 600w, ${STILL_MOBILE}-900.webp 900w`} sizes="100vw" />}
        <img src={`${T}/hero-1920.webp`} srcSet={`${T}/hero-1280.webp 1280w, ${T}/hero-1920.webp 1920w, ${T}/hero-2560.webp 2560w`} sizes="100vw" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" style={fit} />
      </picture>
      {canPlay && (
        <video ref={registerFilm} key={src} autoPlay muted loop playsInline preload="auto" poster={`${T}/hero-1920.webp`} onPlay={notifyFilm} onPause={notifyFilm} className="absolute inset-0 h-full w-full object-cover" style={fit}>
          <source src={`${src}.webm`} type="video/webm" />
          <source src={`${src}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

/** Pause / play for the page's film. Renders nothing when no video is playing (phones, reduced motion). */
export function FilmToggle({ className = "" }: { className?: string }) {
  const state = useSyncExternalStore(subscribeFilm, () => (filmEl ? (filmEl.paused ? "paused" : "playing") : "none"), () => "none");
  if (state === "none") return null;
  const paused = state === "paused";
  return (
    <button type="button" onClick={() => { if (!filmEl) return; if (filmEl.paused) void filmEl.play(); else filmEl.pause(); }}
      aria-label={paused ? "Play the background video" : "Pause the background video"}
      className={`grid h-11 w-11 place-items-center rounded-full bg-[#14181F]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#14181F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}>
      {paused
        ? <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 translate-x-[1px]" fill="currentColor"><path d="M4 2.5v11l9.5-5.5z" /></svg>
        : <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor"><rect x="3.5" y="2.5" width="3" height="11" rx="1" /><rect x="9.5" y="2.5" width="3" height="11" rx="1" /></svg>}
    </button>
  );
}

export const PHOTOS = {
  rope: { src: `${T}/rope-1400.webp`, set: `${T}/rope-800.webp 800w, ${T}/rope-1400.webp 1400w`, w: 1817, h: 2272, alt: "A guide's hands coiling a red rope on the tailgate of a 4x4 at dawn, with a helmet, crampons, a thermos and a paper map laid out beside it." },
  guide: { src: `${T}/guide-2400.webp`, set: `${T}/guide-1280.webp 1280w, ${T}/guide-2400.webp 2400w`, w: 2496, h: 1664, alt: "A guide in a red jacket points up a snowy ridge while four clients in helmets and harnesses stand behind, listening." },
  hut: { src: `${T}/hut-2400.webp`, set: `${T}/hut-1280.webp 1280w, ${T}/hut-2400.webp 2400w`, w: 2496, h: 1664, alt: "A small stone hut glowing at blue hour below snowy peaks, with three hikers on a bench outside." },
} as const;

export function Photo({ name, sizes = "100vw", className = "", style, alt }: { name: keyof typeof PHOTOS; sizes?: string; className?: string; style?: CSSProperties; alt?: string }) {
  const p = PHOTOS[name];
  // eslint-disable-next-line @next/next/no-img-element -- static export: no image optimisation; srcset is hand-made
  return <img src={p.src} srcSet={p.set} sizes={sizes} width={p.w} height={p.h} alt={alt ?? p.alt} loading="lazy" decoding="async" className={className} style={style} />;
}

/* Day plan ---------------------------------------------------------------- */
export const PROFILE = [[0, 1450], [2, 1620], [4, 1910], [5.5, 2180], [7, 2390], [8.2, 2604], [9.5, 2380], [11, 2050], [12.5, 1780], [14, 1450]] as const;
export const PACES = { relaxed: { name: "Relaxed", up: 300, flat: 3.2 }, steady: { name: "Steady", up: 400, flat: 4 }, fit: { name: "Fit", up: 500, flat: 4.6 } };
export type Pace = keyof typeof PACES;
export const PACE_KEYS = Object.keys(PACES) as Pace[];
export const fmt = (h: number) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; };
export const SUNSET = 18 + 10 / 60;

export function dayPlan(pace: Pace) {
  const P = PACES[pace];
  let t = 7.5; const times = [t];
  for (let i = 1; i < PROFILE.length; i++) {
    const dk = PROFILE[i][0] - PROFILE[i - 1][0], up = Math.max(0, PROFILE[i][1] - PROFILE[i - 1][1]), down = Math.max(0, PROFILE[i - 1][1] - PROFILE[i][1]);
    t += dk / P.flat + up / P.up + down / 800; times.push(t);
  }
  const summitAt = times[5], downAt = times[times.length - 1];
  const late = downAt > 17.5;
  return { times, summitAt, downAt, late, turnBy: summitAt + 0.75, note: late ? "Sunset is 18:10. Leave earlier or pick the shorter route." : `Turn around by ${fmt(summitAt + 0.75)} at the latest. Sunset is 18:10.` };
}
export function usePace(initial: Pace = "steady") {
  const [pace, setPace] = useState<Pace>(initial);
  return { pace, setPace, ...dayPlan(pace) };
}
/** SVG path for the profile inside a w×h box (with padding). */
export function profilePath(w: number, h: number, pad = { x: 30, top: 30, bottom: 30 }) {
  const X = (km: number) => pad.x + (km / 14) * (w - pad.x * 2);
  const Y = (m: number) => h - pad.bottom - ((m - 1300) / 1400) * (h - pad.top - pad.bottom);
  const line = PROFILE.map(([k, m], i) => `${i ? "L" : "M"}${X(k).toFixed(1)} ${Y(m).toFixed(1)}`).join(" ");
  return { X, Y, line, area: `${line} L${X(14)} ${h - pad.bottom} L${X(0)} ${h - pad.bottom}Z` };
}

/* Waivers ----------------------------------------------------------------- */
export const GROUP = [{ n: "Aisha K.", w: true, m: true }, { n: "Ben R.", w: true, m: false }, { n: "Chloé D.", w: false, m: false }, { n: "Daniel O.", w: true, m: true }, { n: "Eva L.", w: true, m: true }, { n: "Felix M.", w: false, m: true }];
export function useWaivers() {
  const [g, setG] = useState(GROUP);
  const [nudged, setNudged] = useState(false);
  const missing = g.filter((p) => !p.w || !p.m).length;
  return { g, nudged, missing, remind: () => setNudged(true), fastForward: () => setG(g.map((p) => ({ ...p, w: true, m: true }))), status: (ok: boolean) => (ok ? "Signed" : nudged ? "Reminded" : "Missing") };
}

/* Kit list ---------------------------------------------------------------- */
export const GEAR = [["Boots with ankle support", true], ["Waterproof jacket", true], ["Warm hat and gloves", true], ["2 L of water", true], ["Helmet", false], ["Harness", false], ["Head torch", true], ["Lunch and snacks", true]] as const;
export const gearState = (own: boolean, hire: boolean) => (own ? "Has it" : hire ? "Hired · $8" : "Bringing own");

/* Season ------------------------------------------------------------------ */
export const TRIPS = [["Ridge traverse", "Sat 14 Jun", 6, 6], ["Glacier intro", "Sun 15 Jun", 4, 6], ["Sunrise summit", "Wed 18 Jun", 3, 8], ["Two-day hut trip", "Sat 21 Jun", 8, 8]] as const;
export const tripState = (b: number, cap: number) => (b === cap ? "Full · 3 waiting" : `${cap - b} places left`);

/* Copy -------------------------------------------------------------------- */
export const COPY = {
  h1: "Lead the trip, not the paperwork.",
  lede: "Trailhead handles bookings, waivers, kit lists and the day plan for mountain guides, so on the morning of the trip all you pack is the rope.",
  cta: "List your trips",
  price: "$2 a guest. Nothing when you're off the hill.",
  priceBody: "You pay only for guests who come out with you, and your first ten guests are free. Everything on this page is included. Card fees are passed on at cost.",
  free: "We'll email you a link to set up your first trip.",
  send: "Get a setup link",
  close: "See you at the trailhead.",
  sent: "This is a demo, so no email was sent.",
};
export const FAQ: [string, string][] = [
  ["Can guests move to another date?", "Yes. They can switch to any trip with space, and their deposit moves with them."],
  ["Can I use my own waiver?", "Yes. Upload yours, or start from one written for guiding and have your insurer check it."],
  ["What about weather cancellations?", "Cancel a trip in one tap. Guests get a text and a choice of a refund, a credit or another date."],
  ["Can I add assistant guides?", "Yes. They see the day plan and guest list for their trips, not your accounts."],
];

/** Email sign-up with a demo-only confirmation. Styling is passed in. */
export function SignUp({ inputClass, buttonClass, formClass = "", doneClass = "" }: { inputClass: string; buttonClass: string; formClass?: string; doneClass?: string }) {
  const [sent, setSent] = useState(false);
  if (sent) return <p role="status" className={doneClass}>{COPY.sent}</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className={`flex flex-col gap-3 sm:flex-row ${formClass}`}>
      <label className="flex-1"><span className="sr-only">Email</span><input type="email" required autoComplete="email" placeholder="you@yourguiding.com" className={`w-full ${inputClass}`} /></label>
      <button type="submit" className={buttonClass}>{COPY.send}</button>
    </form>
  );
}
