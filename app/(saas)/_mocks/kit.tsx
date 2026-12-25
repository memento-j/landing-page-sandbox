import { useSyncExternalStore } from "react";
import { PORTFOLIO_URL } from "../../(gallery)/_lib/site";

// Small shared pieces for the concept pages. Each page passes its own colours
// and type, so these carry structure only.

export const wrapX = "mx-auto max-w-[1320px] px-5 md:px-10";

export function Faq({ title, items, className = "", headingClass = "", lineColor, answerClass = "" }: {
  title: string; items: [string, string][]; className?: string; headingClass?: string; lineColor: string; answerClass?: string;
}) {
  return (
    <section aria-labelledby="faq-h" className={className}>
      <div className={`${wrapX} grid gap-10 py-24 md:py-32 lg:grid-cols-[0.8fr_1.2fr]`}>
        <h2 id="faq-h" className={headingClass}>{title}</h2>
        <div className="border-t-2" style={{ borderColor: lineColor }}>
          {items.map(([q, a]) => (
            <details key={q} className="group border-b" style={{ borderColor: `color-mix(in srgb, ${lineColor} 30%, transparent)` }}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[19px] font-bold">
                {q}
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 2v12M2 8h12" /></svg>
              </summary>
              <p className={`max-w-[62ch] pb-5 text-[17px] leading-[1.55] ${answerClass}`}>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer({ name, className = "" }: { name: string; className?: string }) {
  return (
    <footer className={className}>
      <div className={`${wrapX} flex flex-wrap items-baseline justify-between gap-4 py-10 text-[14px]`}>
        <p><span className="font-bold">{name}</span> is a made-up product for a design demo.</p>
        <a href={PORTFOLIO_URL} className="underline decoration-1 underline-offset-4 hover:decoration-2">Concept project by Julian</a>
      </div>
    </footer>
  );
}

// Full-bleed hero video spot. Until the Higgsfield clip exists it shows a
// tinted stand-in in the shot's palette plus a label describing the shot, so
// the copy and overlays can be designed against the real light.
export function VideoSlot({ shot, tint, className = "", children }: { shot: string; tint: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: tint }}>
      <div aria-hidden="true" className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(rgb(255 255 255/0.5) 0.6px, transparent 0.8px)", backgroundSize: "3px 3px" }} />
      {children}
      <p className="absolute right-4 bottom-20 max-w-[340px] md:top-20 md:bottom-auto border border-dashed border-white/50 bg-black/30 px-3 py-2 text-[12px] leading-[1.4] text-white/85 md:right-6">
        Video placeholder (Higgsfield, later): {shot}
      </p>
    </div>
  );
}

const rmQuery = "(prefers-reduced-motion: reduce)";
// Reduced-motion preference as state, without setting state inside an effect
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(rmQuery); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(rmQuery).matches,
    () => false,
  );
}
