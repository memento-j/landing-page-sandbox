"use client";

import { useEffect, useRef, useState } from "react";

// Decorative hero loop. Sources are attached from JS only when the screen is
// md+ and the visitor hasn't asked for reduced motion, so phones and
// reduced-motion visitors never download the video (reduced motion on md+
// gets the poster; phones get neither, the video box is hidden there).
// `muted` is set on the element in JS because React doesn't reliably write it
// into server-rendered HTML, and browsers only autoplay muted video.

const POSTER = "/media/cafe/kestle-hero-poster.webp";
const WEBM = "/media/cafe/kestle-hero.webm";
const MP4 = "/media/cafe/kestle-hero.mp4";

export function HeroVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      // Poster only on md+ too: the video box is hidden on phones.
      if (wide.matches && !v.getAttribute("poster")) v.poster = POSTER;
      if (wide.matches && !still.matches) {
        if (!v.currentSrc) {
          v.muted = true;
          v.src = v.canPlayType('video/webm; codecs="vp9"') ? WEBM : MP4;
        }
        setActive(true);
        if (!pausedRef.current) v.play().catch(() => {});
      } else {
        v.pause();
        setActive(false);
      }
    };

    sync();
    wide.addEventListener("change", sync);
    still.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      still.removeEventListener("change", sync);
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    if (pausedRef.current) v.pause();
    else v.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      {active && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-5 right-5 z-10 min-h-11 bg-[#D8D5CE]/85 px-3 text-[14px] font-semibold text-[#22211F] underline underline-offset-4 md:bottom-8 md:right-8"
        >
          {paused ? "Play video" : "Pause video"}
        </button>
      )}
    </>
  );
}
