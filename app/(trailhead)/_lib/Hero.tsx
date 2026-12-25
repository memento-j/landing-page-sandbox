"use client";
import { useEffect, useRef, useState } from "react";
import { wrapX } from "./kit";
import { C, DISPLAY, cond, font, ss } from "./brand";
import { COPY, Film, FilmToggle, useReducedMotion } from "./shared";

/*
 * Scroll choreography for the intro (all of it tied to scroll position, so it
 * runs as fast or slow as the visitor scrolls, and reverses cleanly):
 *   0.00-0.58  the letters zoom into the middle of the I; the film settles from 115% to 100%
 *   0.28-0.56  the paper dissolves as it passes, so letter edges sweep by as a veil
 *   0.45-0.75  a sky wash rises behind where the copy will sit
 *   0.55-0.92  headline, then paragraph, then button rise and sharpen
 *   0.92-1.00  hold, then the page scrolls on
 */
export function KnockoutHero() {
  const wrap = useRef<HTMLDivElement>(null);
  const text = useRef<SVGTextElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const group = useRef<SVGGElement>(null);
  const mask = useRef<SVGMaskElement>(null);
  const cover = useRef<SVGRectElement>(null);
  const paper = useRef<SVGRectElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const wash = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const copy = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = wrap.current, t = text.current, g = group.current; if (!el || !t || !g) return;
    let raf = 0, shown = false;
    // zoom into the middle of the I: its horizontal centre, half a cap height above the baseline (y 610)
    const origin = () => { const r = t.getExtentOfChar(3); return [r.x + (r.width + 6) / 2, 610 - 400 * 0.36]; };
    // fit the viewBox to the word so it always fills the width with a margin
    const fit = () => {
      const s = svg.current; if (!s) return;
      const b = t.getBBox(), pad = b.width * 0.04;
      const vx = b.x - pad, vy = b.y - pad, vw = b.width + pad * 2, vh = b.height + pad * 2;
      s.setAttribute("viewBox", `${vx} ${vy} ${vw} ${vh}`);
      // Size the mask to exactly what's on screen (the viewBox plus the letterbox
      // that "meet" adds). Safari rasterises masks into a size-capped bitmap, so
      // an oversized mask region comes out low-res and the word looks blurry.
      const W = s.clientWidth || innerWidth, H = s.clientHeight || innerHeight;
      const k = Math.min(W / vw, H / vh), aw = W / k, ah = H / k;
      const area = { x: vx - (aw - vw) / 2 - 2, y: vy - (ah - vh) / 2 - 2, width: aw + 4, height: ah + 4 };
      for (const el of [mask.current, cover.current, paper.current]) if (el) for (const [key, v] of Object.entries(area)) el.setAttribute(key, String(v));
    };
    fit();
    let [ox, oy] = origin();
    const ranges: [number, number][] = [[0.55, 0.8], [0.62, 0.86], [0.68, 0.92]];
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = reduce ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      const zoom = Math.pow(Math.min(1, p / 0.58), 2.2);
      g.setAttribute("transform", `translate(${ox} ${oy}) scale(${1 + zoom * 70}) translate(${-ox} ${-oy})`);
      if (svg.current) { const o = 1 - ss(0.28, 0.56, p); svg.current.style.opacity = String(o); svg.current.style.visibility = o === 0 ? "hidden" : "visible"; }
      if (film.current) film.current.style.transform = `scale(${1.15 - 0.15 * ss(0, 0.65, p)})`;
      if (wash.current) wash.current.style.opacity = String(ss(0.45, 0.75, p));
      if (hint.current) hint.current.style.opacity = String(1 - ss(0, 0.06, p));
      copy.current.forEach((n, i) => {
        if (!n) return;
        const k = ss(ranges[i][0], ranges[i][1], p);
        n.style.opacity = String(k);
        n.style.transform = `translate3d(0, ${(1 - k) * 56}px, 0)`;
        n.style.filter = k > 0.99 ? "none" : `blur(${(1 - k) * 10}px)`;
      });
      const now = p > 0.7;
      if (now !== shown) { shown = now; setReady(now); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    document.fonts?.ready.then(() => { fit(); [ox, oy] = origin(); paint(); });
    paint();
    const onResize = () => { fit(); [ox, oy] = origin(); onScroll(); };
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onResize);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, [reduce]);
  const set = (i: number) => (n: HTMLElement | null) => { copy.current[i] = n; };
  return (
    <div ref={wrap} data-hero className={reduce ? "relative h-[100svh]" : "relative h-[300svh]"}>
      <section aria-labelledby="p-h1" className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden">
        <div ref={film} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.15)" }}><Film /></div>
        <FilmToggle className="absolute bottom-6 left-5 z-20 md:left-10" />
        <svg ref={svg} aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">
          <defs>
            <mask ref={mask} id="p-knock" maskUnits="userSpaceOnUse" x="-400" y="-1600" width="2400" height="4100">
              <rect ref={cover} x="-400" y="-1600" width="2400" height="4100" fill="white" />
              <g ref={group}>
                <text ref={text} x="800" y="610" textAnchor="middle" fontSize="400" fontWeight="900" fill="black" className={font.className} style={cond(62)} letterSpacing="-6">TRAILHEAD</text>
              </g>
            </mask>
          </defs>
          <rect ref={paper} x="-400" y="-1600" width="2400" height="4100" fill={C.paper} mask="url(#p-knock)" />
        </svg>
        <div ref={wash} aria-hidden="true" className="absolute inset-x-0 top-0 h-[80%] bg-gradient-to-b from-[#DCE6EE]/92 via-[#E9E6E2]/70 to-transparent" style={{ opacity: 0 }} />
        <header className={`${wrapX} relative z-10 flex items-center justify-between pt-6 text-[#14213D]`}>
          <span className="text-[15px] font-bold uppercase max-sm:hidden" style={cond(100)}>Software for mountain guides</span>
          <a href="#start" className="ml-auto rounded-full bg-[#14213D] px-5 py-2.5 text-[14px] font-bold whitespace-nowrap text-white uppercase transition-colors hover:bg-[#EE5A2C] hover:text-[#14213D]">{COPY.cta}</a>
        </header>
        <p ref={hint} aria-hidden="true" className="absolute inset-x-0 bottom-10 text-center text-[15px] font-bold text-[#14213D] uppercase">Scroll</p>
        <div className={`${wrapX} absolute inset-x-0 top-[16%] z-10 text-[#14213D]`}>
          <h1 ref={set(0)} id="p-h1" className={`${DISPLAY} max-w-[11ch] text-[64px] will-change-[transform,opacity] md:text-[128px]`} style={{ ...cond(70), opacity: 0 }}>{COPY.h1}</h1>
          <p ref={set(1)} className="mt-5 max-w-[44ch] text-[18px] leading-[1.5] font-medium will-change-[transform,opacity]" style={{ opacity: 0 }}>{COPY.lede}</p>
          <a ref={set(2)} href="#start" tabIndex={ready ? 0 : -1} className="mt-7 inline-flex min-h-14 items-center rounded-full bg-[#EE5A2C] px-7 text-[16px] font-extrabold text-[#14213D] uppercase transition-colors hover:text-white hover:bg-[#14213D]" style={{ opacity: 0 }}>{COPY.cta}</a>
        </div>
      </section>
    </div>
  );
}
