
// Shared page pieces for Trailhead (copied from the SaaS concept kit so this
// site stands alone).

export const wrapX = "px-5 md:px-10";

export function Faq({ title, items, className = "", headingClass = "", lineColor, answerClass = "", wrap = wrapX }: {
  title: string; items: [string, string][]; className?: string; headingClass?: string; lineColor: string; answerClass?: string; wrap?: string;
}) {
  return (
    <section aria-labelledby="faq-h" className={className}>
      <div className={`${wrap} grid gap-10 py-24 md:py-32 lg:grid-cols-[0.8fr_1.2fr]`}>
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
