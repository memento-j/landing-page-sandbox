"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Item } from "./data";

// The demo itself, running live in a frame. Desktop: scroll inside it, drag
// its edge (or pick a preset) and the real site reflows at that width.
// "Open" grows the frame to fill the window, then goes to the site.

const PRESETS = [
  { id: "desktop", label: "Desktop", w: 1440 },
  { id: "tablet", label: "Tablet", w: 820 },
  { id: "phone", label: "Phone", w: 390 },
] as const;
const MIN = 360;
const TICKS = [390, 768, 1024, 1440];
const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Layout = {
  /** Height of the stage; the frame works at any height. */
  stageClassName?: string;
  /** Outer spacing of the whole block. */
  className?: string;
};

export function LiveStage({ item, srcSet, src, stageClassName = "h-[560px] md:h-[600px]", className = "pb-24 md:pb-32" }: { item: Item; srcSet: string; src: string } & Layout) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const v = useRef(1440); // the site's width, in its own pixels
  const maxV = useRef(1440);
  const s = useRef(1); // on-screen scale
  const raf = useRef(0);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string>("desktop");

  const paint = useCallback(() => {
    const stage = stageRef.current, frame = frameRef.current, iframe = iframeRef.current;
    if (!stage || !frame) return;
    const W = stage.clientWidth, H = stage.clientHeight;
    s.current = W / maxV.current;
    stage.style.setProperty("--s", String(s.current));
    frame.style.width = `${v.current * s.current}px`;
    stage.style.setProperty("--fw", `${v.current * s.current}px`);
    if (iframe) {
      iframe.style.width = `${v.current}px`;
      iframe.style.height = `${H / s.current}px`;
      iframe.style.transform = `scale(${s.current})`;
    }
    const px = Math.round(v.current);
    if (readoutRef.current) readoutRef.current.textContent = `${px} px`;
    handleRef.current?.setAttribute("aria-valuenow", String(px));
    handleRef.current?.setAttribute("aria-valuetext", `${px} pixels wide`);
  }, []);

  const animateTo = useCallback((target: number) => {
    cancelAnimationFrame(raf.current);
    const from = v.current, t0 = performance.now(), D = 900;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.current = target; paint(); return; }
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / D);
      v.current = from + (target - from) * expoOut(t);
      paint();
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [paint]);

  useEffect(() => {
    const mq = matchMedia("(max-width: 767px)");
    const fit = () => {
      setCompact(mq.matches);
      maxV.current = mq.matches ? 390 : 1440;
      v.current = Math.min(v.current, maxV.current);
      if (mq.matches) v.current = 390;
      paint();
    };
    fit();
    mq.addEventListener("change", fit);
    addEventListener("resize", paint);
    const t = setTimeout(() => setLive(true), 250); // let the page settle first
    const reset = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      const f = frameRef.current;
      if (f) f.removeAttribute("style");
      handleRef.current?.style.removeProperty("visibility");
      document.documentElement.style.overflow = "";
      paint();
    };
    addEventListener("pageshow", reset);
    return () => { mq.removeEventListener("change", fit); removeEventListener("resize", paint); removeEventListener("pageshow", reset); clearTimeout(t); cancelAnimationFrame(raf.current); };
  }, [paint]);

  useEffect(() => { if (live) paint(); }, [live, paint]);

  // Drag the frame's edge
  const drag = useRef<{ x: number; v: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    cancelAnimationFrame(raf.current);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, v: v.current };
    frameRef.current?.setAttribute("data-dragging", "");
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    v.current = Math.max(MIN, Math.min(maxV.current, drag.current.v + (e.clientX - drag.current.x) / s.current));
    setActive("custom");
    paint();
  };
  const onUp = () => { drag.current = null; frameRef.current?.removeAttribute("data-dragging"); };
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 100 : 20;
    const next = e.key === "ArrowLeft" ? v.current - step : e.key === "ArrowRight" ? v.current + step : e.key === "Home" ? MIN : e.key === "End" ? maxV.current : null;
    if (next === null) return;
    e.preventDefault();
    v.current = Math.max(MIN, Math.min(maxV.current, next));
    setActive("custom");
    paint();
  };

  // Grow into the site
  const open = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!ready || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = frameRef.current, iframe = iframeRef.current;
    if (!frame || !iframe) return;
    e.preventDefault();
    cancelAnimationFrame(raf.current);
    try { iframe.contentWindow?.scrollTo(0, 0); } catch {}
    const r = frame.getBoundingClientRect();
    const VW = document.documentElement.clientWidth, VH = innerHeight;
    Object.assign(frame.style, { position: "fixed", zIndex: "90", left: `${r.left}px`, top: `${r.top}px`, height: `${r.height}px`, margin: "0" });
    frame.setAttribute("data-opening", "");
    handleRef.current?.style.setProperty("visibility", "hidden");
    document.documentElement.style.setProperty("overflow", "hidden");
    const v0 = v.current, t0 = performance.now(), D = 950;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / D), k = inOut(t);
      const w = r.width + (VW - r.width) * k, h = r.height + (VH - r.height) * k;
      const vv = v0 + (VW - v0) * k, sc = w / vv;
      Object.assign(frame.style, { left: `${r.left * (1 - k)}px`, top: `${r.top * (1 - k)}px`, width: `${w}px`, height: `${h}px` });
      Object.assign(iframe.style, { width: `${vv}px`, height: `${h / sc}px`, transform: `scale(${sc})` });
      if (t < 1) requestAnimationFrame(step);
      else location.assign(item.href);
    };
    requestAnimationFrame(step);
  };

  return (
    <section aria-labelledby={`${item.slug}-a`} className={className}>
      {/* Bar: name, presets, open */}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pb-5">
        <div>
          <h2 id={`${item.slug}-a`} className="text-[40px] leading-none font-extrabold tracking-[-0.02em] [font-stretch:125%] md:text-[56px]">{item.name}</h2>
          <p className="mt-2 text-[17px] text-[var(--muted)]">{item.kind}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {!compact && (
            <div role="group" aria-label="Preview width" className="flex border border-[var(--line)] p-1">
              {PRESETS.map((p) => (
                <button key={p.id} type="button" aria-pressed={active === p.id} onClick={() => { setActive(p.id); animateTo(p.w); }}
                  className={`min-h-10 px-4 text-[15px] font-semibold transition-colors duration-150 ${active === p.id ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--fg)] hover:bg-[var(--hover)]"}`}>
                  {p.label}
                </button>
              ))}
            </div>
          )}
          <a href={item.href} onClick={open} className="inline-flex min-h-12 items-center gap-3 bg-[var(--btn-bg)] px-6 text-[17px] font-bold text-[var(--btn-fg)] [font-stretch:112%] transition-[background-color] duration-150 hover:bg-[var(--btn-hover)]">
            Open {item.name}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h9M8.5 4l4 4-4 4" /></svg>
          </a>
        </div>
      </div>

      {/* Stage */}
      <div ref={stageRef} className={`relative md:mt-7 ${stageClassName}`}>
        {!compact && (
          // Ruler: common breakpoints, at the frame's scale
          <div aria-hidden="true" className={`pointer-events-none absolute -top-7 left-0 h-7 w-full border-t border-[var(--line)] transition-opacity duration-500 ${live ? "opacity-100" : "opacity-0"}`}>
            {TICKS.map((t) => (
              <span key={t} className={`absolute top-0 flex h-full items-start ${t === 1440 ? "-translate-x-full" : ""}`} style={{ left: `calc(var(--s, 1) * ${t}px)` }}>
                <span className="block h-2 w-px bg-[var(--muted)]" />
                <span className={`pt-0.5 text-[12px] leading-none tabular-nums text-[var(--muted)] ${t === 1440 ? "order-first pr-1.5" : "pl-1.5"}`}>{t}</span>
              </span>
            ))}
          </div>
        )}
        {/* the full width the site can take, dashed */}
        {!compact && <div aria-hidden="true" className="pointer-events-none absolute inset-0 border border-dashed border-[var(--line)]" />}
        <div ref={frameRef} className="lsf relative h-full w-full overflow-hidden bg-[#F4F2EC] shadow-[0_30px_60px_-24px_var(--shadow),0_8px_20px_var(--shadow-soft)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- poster until the live site loads */}
          <img src={src} srcSet={srcSet} sizes="100vw" alt="" className={`absolute inset-0 h-full w-full object-cover object-left-top transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`} />
          {live && (
            <iframe
              ref={iframeRef}
              src={item.href}
              title={`${item.name}, running live`}
              tabIndex={-1}
              onLoad={() => { setReady(true); paint(); }}
              className={`absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"} ${compact ? "pointer-events-none" : ""}`}
            />
          )}
          {compact && (
            <a href={item.href} onClick={open} aria-label={`Open ${item.name}`} className="absolute inset-0" />
          )}
        </div>
        {!compact && (
          <div
            ref={handleRef}
            role="slider"
            tabIndex={0}
            aria-label="Preview width"
            aria-valuemin={MIN}
            aria-valuemax={1440}
            aria-valuenow={1440}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
            className="lsh group absolute top-0 z-10 flex h-full w-8 cursor-ew-resize touch-none items-center justify-center"
            style={{ left: "calc(var(--fw, 100%) - 4px)" }}
          >
            <span className="block h-20 w-1.5 rounded-full bg-[var(--fg)] shadow-[0_2px_8px_var(--shadow)] transition-[height] duration-200 group-hover:h-28 group-focus-visible:h-28" />
          </div>
        )}
      </div>
      <p className="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-[15px] text-[var(--muted)]">
        <span>{compact ? "This is the real site, running live. Tap it to step inside." : "This is the real site, running live. Scroll inside it, or drag its edge to resize it."}</span>
        {!compact && <span ref={readoutRef} className="tabular-nums" aria-hidden="true">1440 px</span>}
      </p>

      {/* About the build */}
      <div className="mt-14 grid gap-10 md:grid-cols-12">
        <p className="text-[19px] leading-[1.5] md:col-span-5">{item.about}</p>
        <ul className="space-y-3 text-[16px] leading-[1.5] text-[var(--soft)] md:col-span-4">
          {item.built.map((b) => (
            <li key={b} className="grid grid-cols-[18px_1fr] gap-2"><span aria-hidden="true" className="mt-[0.55em] block h-1.5 w-3 bg-[var(--fg)]" />{b}</li>
          ))}
        </ul>
        <p className="text-[15px] leading-[1.6] text-[var(--muted)] md:col-span-3">{item.stack}</p>
      </div>
    </section>
  );
}
