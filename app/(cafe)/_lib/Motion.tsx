"use client";

import { useEffect } from "react";
import "./motion.css";

// Motion for the café page. The features are written onto
// <html data-motion="..."> so motion.css can switch them on:
//   punch  the logo's dots are punched in one by one on load
//   panes  the hero film opens like blinds going up
//   rise   hero subtitle and button arrive after the name
//   day    "When to come" runs with your scroll: a line crosses the day and
//          punches a hole at each time as it passes
// Content is visible by default: nothing is hidden unless the flag is set,
// and with prefers-reduced-motion the flag is never set.

const FEATURES = "panes rise punch day";

/** Sets the flag before first paint so nothing flashes in its final state. */
export function MotionBoot() {
  // It also lifts the hero blinds itself as soon as the HTML is parsed, so the
  // hero never waits for the JavaScript bundle (slow phones used to sit on
  // blank panes until React hydrated).
  const js = `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-motion",${JSON.stringify(FEATURES)});function lift(){requestAnimationFrame(function(){requestAnimationFrame(function(){d.setAttribute("data-hero-open","")})})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",lift);else lift()})()`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.motion) return; // reduced motion, or boot did not run
    root.classList.add("m-live");
    const features = root.dataset.motion.split(" ");
    const has = (f: string) => features.includes(f);

    // Hero: the boot script has normally lifted it already; this is a backstop.
    // (The flag lives on <html>, which may differ from the server HTML; on the
    // hero section itself React would report a hydration mismatch.)
    root.setAttribute("data-hero-open", "");

    // Everything else opens once, when it comes into view.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.setAttribute("data-in", "");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    document.querySelectorAll("[data-m-reveal]").forEach((el) => io.observe(el));

    // The day: progress follows the scroll, both ways. The scroll sets a
    // target; the line glides after it (frame-rate independent easing), so
    // it eases into the end instead of stopping dead when the scroll does.
    const line = document.querySelector<HTMLElement>('[data-m="day-line"]');
    const wrap = line?.parentElement ?? null;
    let target = 0;
    let shown = 0;
    let glide = 0;
    let last = 0;
    const paint = () => {
      if (!wrap) return;
      wrap.style.setProperty("--p", shown.toFixed(4));
      wrap.style.setProperty("--x", `${(shown * wrap.clientWidth).toFixed(1)}px`);
      wrap.querySelectorAll<HTMLElement>('[data-m="day-item"]').forEach((li) => {
        li.toggleAttribute("data-passed", shown > Number(li.dataset.pos) * 0.98 + 0.02);
      });
    };
    const step = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16.7;
      last = now;
      shown += (target - shown) * (1 - Math.pow(1 - 0.18, dt / 16.7));
      if (Math.abs(target - shown) < 0.0005) shown = target;
      paint();
      glide = shown === target ? 0 : requestAnimationFrame(step);
      if (!glide) last = 0;
    };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const vh = window.innerHeight;
        if (wrap && wrap.offsetParent !== null) {
          // 0 when the timeline's top enters at the bottom of the screen; 1
          // when its bottom edge is comfortably inside (10% up from the
          // bottom), so the day is always complete once all of it is in
          // view, on short screens too. Smoothstep softens both ends.
          const r = wrap.getBoundingClientRect();
          const t = Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh * 0.1)));
          target = t * t * (3 - 2 * t);
          if (!glide) glide = requestAnimationFrame(step);
        }
        document.querySelectorAll<HTMLElement>('[data-m="day-item-m"]').forEach((li) => {
          if (li.offsetParent === null) return;
          const passed = li.getBoundingClientRect().top < vh * 0.82;
          li.toggleAttribute("data-passed", passed);
        });
      });
    };
    if (has("day")) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glide);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
