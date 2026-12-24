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
  const js = `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-motion",${JSON.stringify(FEATURES)});setTimeout(function(){if(!d.classList.contains("m-live"))d.removeAttribute("data-motion")},4000)})()`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.motion) return; // reduced motion, or boot did not run
    root.classList.add("m-live");
    const features = root.dataset.motion.split(" ");
    const has = (f: string) => features.includes(f);

    // Hero: opens on load (two frames in, so the start state paints first).
    const hero = document.getElementById("top");
    requestAnimationFrame(() => requestAnimationFrame(() => hero?.setAttribute("data-in", "")));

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

    // The day: progress follows the scroll, both ways.
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const vh = window.innerHeight;
        const line = document.querySelector<HTMLElement>('[data-m="day-line"]');
        const wrap = line?.parentElement;
        if (wrap && wrap.offsetParent !== null) {
          // 0 when the timeline's middle enters at the bottom; 1 when it
          // reaches the middle of the screen, so it is complete by the time
          // the whole day is in view.
          const r = wrap.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (vh - (r.top + r.height / 2)) / (vh * 0.5)));
          wrap.style.setProperty("--p", p.toFixed(4));
          wrap.querySelectorAll<HTMLElement>('[data-m="day-item"]').forEach((li) => {
            const passed = p > Number(li.dataset.pos) * 0.98 + 0.02;
            li.toggleAttribute("data-passed", passed);
          });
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
