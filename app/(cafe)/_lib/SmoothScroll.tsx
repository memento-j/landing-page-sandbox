"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Smoothed wheel scrolling for the whole page, plus eased jumps for the
// in-page links (#menu, #morning, #visit, #top). Scrolling stays native
// underneath (window scroll position, so position: sticky keeps working);
// touch scrolling is left alone; keyboard scrolling is untouched. With
// prefers-reduced-motion, Lenis turns smoothing off and jumps are instant.

const EASE = (t: number) => 1 - Math.pow(1 - t, 4); // easeOutQuart

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1, // how quickly the page catches up with the wheel
      wheelMultiplier: 1,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    // In-page links: ease to the target, update the URL, and move keyboard
    // focus there so Tab continues from the new section.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, {
        duration: 1.1,
        easing: EASE,
        onComplete: () => {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        },
      });
      history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
