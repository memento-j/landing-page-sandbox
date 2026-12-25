"use client";
import { Roboto_Flex } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { Faq, Footer, wrapX } from "./kit";

const flex = Roboto_Flex({ subsets: ["latin"], axes: ["wdth", "opsz", "GRAD"], display: "swap" });
const C = { red: "#FF4D1F", ink: "#140F0C", paper: "#F3EFE6", soft: "#4C443E" };
const H2 = "text-[40px] leading-[0.92] tracking-[-0.03em] md:text-[66px] [font-variation-settings:'wght'_820,'wdth'_80]";

function Letters({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const spans = [...el.querySelectorAll<HTMLSpanElement>("[data-l]")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let px = -9999, py = -9999, last = 0, raf = 0, visible = true;
    const cur = spans.map(() => ({ w: 400, d: 100 }));
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(el);
    const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY; last = performance.now(); };
    addEventListener("pointermove", onMove, { passive: true });
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick); if (!visible) return;
      const idle = t - last > 2500;
      spans.forEach((s, i) => {
        let k: number;
        if (still) k = 0.5;
        else if (idle) k = 0.5 + 0.5 * Math.sin(t / 650 - i * 0.55);
        else { const r = s.getBoundingClientRect(); const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py); k = Math.max(0, 1 - d / 420); }
        const tw = 150 + k * 850, td = 150 - k * 125 * (i % 2 ? 0.6 : 1);
        cur[i].w += (tw - cur[i].w) * 0.14; cur[i].d += (td - cur[i].d) * 0.14;
        s.style.fontVariationSettings = `'wght' ${cur[i].w.toFixed(0)}, 'wdth' ${Math.max(25, cur[i].d).toFixed(0)}, 'opsz' 144`;
      });
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); io.disconnect(); };
  }, []);
  return (
    <div ref={box} aria-hidden="true" className="flex flex-wrap items-end leading-[0.8]">
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="mr-[0.18em] inline-flex whitespace-nowrap">
          {[...word].map((ch, i) => <span key={i} data-l className="inline-block">{ch}</span>)}
        </span>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden text-[#140F0C]" style={{ background: C.red }}>
      <header className={`${wrapX} relative z-10 flex items-center justify-between pt-5`}>
        <span className="text-[22px] tracking-[-0.02em] [font-variation-settings:'wght'_900,'wdth'_60]">Glyphhouse</span>
        <nav className="flex items-center gap-6 text-[15px] [font-variation-settings:'wght'_560]"><a className="max-md:hidden" href="#audit">Audit</a><a className="max-md:hidden" href="#pricing">Pricing</a><a href="#start" className="bg-[#140F0C] px-4 py-2 text-[#F3EFE6] hover:bg-[#F3EFE6] hover:text-[#140F0C]">Scan your fonts</a></nav>
      </header>
      <div className={`${wrapX} relative pt-14 pb-10 md:pt-20`}>
        <h1 className="sr-only">Every font your company uses, licensed and in one place.</h1>
        <div className="text-[23vw] md:text-[15vw] xl:text-[200px]"><Letters text="Every font, licensed." /></div>
        <div className="mt-10 grid gap-6 border-t-2 border-[#140F0C] pt-6 md:grid-cols-[1fr_1fr_auto] md:items-start">
          <p className="max-w-[40ch] text-[19px] leading-[1.45] [font-variation-settings:'wght'_520]">Glyphhouse finds every font your company uses, across websites, apps, slides and design files, and tells you which ones you actually have a licence for.</p>
          <p className="max-w-[36ch] text-[16px] leading-[1.5] text-[#140F0C]/80">Then it buys the missing licences, syncs the library to everyone&apos;s laptop, and keeps the paperwork for the lawyers. Move your cursor over the letters.</p>
          <a href="#start" className="inline-flex min-h-14 items-center bg-[#140F0C] px-6 text-[17px] text-[#F3EFE6] [font-variation-settings:'wght'_700] hover:bg-[#F3EFE6] hover:text-[#140F0C]">Scan your fonts</a>
        </div>
      </div>
    </section>
  );
}

/* Type tester */
function Tester() {
  const [text, setText] = useState("Quarterly report, final final v3");
  const [w, setW] = useState(700), [d, setD] = useState(100), [s, setS] = useState(72);
  const sliders: [string, number, (n: number) => void, number, number][] = [["Weight", w, setW, 100, 1000], ["Width", d, setD, 25, 151], ["Size", s, setS, 24, 140]];
  return (
    <section aria-labelledby="test-h" className="text-[#140F0C]" style={{ background: C.paper }}>
      <div className={`${wrapX} py-24 md:py-32`}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="test-h" className={H2}>Try any font before anyone buys it.</h2>
          <p className="max-w-[46ch] text-[18px] leading-[1.55] text-[#4C443E]">Every typeface in your library, testable in the browser with your own words. Designers stop emailing PDFs of specimens around.</p>
        </div>
        <div className="mt-12 border-2 border-[#140F0C] bg-white">
          <div className="flex flex-wrap gap-x-8 gap-y-4 border-b-2 border-[#140F0C] p-4">
            {sliders.map(([n, v, set, min, max]) => (
              <label key={n} className="flex min-w-[200px] flex-1 items-center gap-3 text-[14px] [font-variation-settings:'wght'_620]">
                <span className="w-14">{n}</span>
                <input type="range" min={min} max={max} value={v} onChange={(e) => set(+e.target.value)} className="flex-1 accent-[#FF4D1F]" />
                <span className="w-12 text-right tabular-nums">{v}</span>
              </label>
            ))}
          </div>
          <label className="block p-5 md:p-8">
            <span className="sr-only">Sample text</span>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} className="w-full resize-none bg-transparent leading-[1] outline-none" style={{ fontSize: `clamp(24px, ${s / 14}vw, ${s}px)`, fontVariationSettings: `'wght' ${w}, 'wdth' ${d}` }} />
          </label>
          <p className="border-t border-[#140F0C]/20 px-5 py-3 text-[13px] text-[#4C443E]">Roboto Flex · Open Font Licence · licensed for web, apps and print</p>
        </div>
      </div>
    </section>
  );
}

/* The audit */
type Row = { font: string; where: string; uses: number; status: "ok" | "missing" | "expired" };
const AUDIT: Row[] = [
  { font: "Neue Display Bold", where: "Website, 3 landing pages", uses: 214, status: "missing" },
  { font: "Grotesk Text", where: "Slides, 41 decks", uses: 1260, status: "ok" },
  { font: "Serif Book Italic", where: "iOS app", uses: 18, status: "expired" },
  { font: "Mono Regular", where: "Docs site", uses: 92, status: "ok" },
  { font: "Script Display", where: "One Instagram template", uses: 6, status: "missing" },
];
function Audit() {
  const [rows, setRows] = useState(AUDIT);
  const bad = rows.filter((r) => r.status !== "ok").length;
  return (
    <section id="audit" aria-labelledby="audit-h" className="scroll-mt-6 bg-[#140F0C] text-[#F3EFE6]">
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="audit-h" className={`${H2} max-w-[16ch]`}>Find the font that gets you a lawyer&apos;s letter.</h2>
        <p className="mt-5 max-w-[50ch] text-[18px] leading-[1.55] text-[#F3EFE6]/75">Glyphhouse scans your sites, apps and shared drives and matches every font to a licence. This is a sample scan:</p>
        <p aria-live="polite" className="mt-10 text-[22px] [font-variation-settings:'wght'_760]">{bad ? <><span className="text-[#FF4D1F]">{bad} problems</span> in {rows.length} fonts</> : <span className="text-[#7CE38B]">All {rows.length} fonts licensed.</span>}</p>
        <ul className="mt-4 border-t border-[#F3EFE6]/30">
          {rows.map((r, i) => (
            <li key={r.font} className="grid items-center gap-x-6 gap-y-1 border-b border-[#F3EFE6]/15 py-4 md:grid-cols-[1.2fr_1.2fr_90px_200px]">
              <span className="text-[20px] [font-variation-settings:'wght'_700]">{r.font}</span>
              <span className="text-[15px] text-[#F3EFE6]/70">{r.where}</span>
              <span className="text-[14px] text-[#F3EFE6]/70 tabular-nums">{r.uses} uses</span>
              {r.status === "ok" ? <span className="text-[15px] text-[#7CE38B] [font-variation-settings:'wght'_650]">Licensed</span> : (
                <button type="button" onClick={() => setRows((rs) => rs.map((x, k) => (k === i ? { ...x, status: "ok" } : x)))} className="min-h-11 justify-self-start border border-[#FF4D1F] px-4 text-left text-[15px] text-[#FF4D1F] hover:bg-[#FF4D1F] hover:text-[#140F0C] md:justify-self-stretch">
                  {r.status === "missing" ? "No licence · buy it" : "Expired · renew"}
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Glyph inspector */
const CHARS = "AaBbGgQqRr&?!@0123456789".split("");
function Inspector() {
  const [c, setC] = useState("g");
  return (
    <section aria-labelledby="glyph-h" style={{ background: C.paper }}>
      <div className={`${wrapX} grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <h2 id="glyph-h" className={H2}>Know exactly what you&apos;re paying for.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#4C443E]">Every licence comes with the full character set and its metrics, so developers set line-heights once and stop guessing.</p>
          <div className="mt-8 grid grid-cols-8 border-t border-l border-[#140F0C]/25">
            {CHARS.map((ch) => (
              <button key={ch} type="button" aria-pressed={c === ch} onClick={() => setC(ch)} onPointerEnter={() => setC(ch)} className={`aspect-square border-r border-b border-[#140F0C]/25 text-[24px] transition-colors duration-100 [font-variation-settings:'wght'_500] ${c === ch ? "bg-[#140F0C] text-[#F3EFE6]" : "hover:bg-white"}`}>{ch}</button>
            ))}
          </div>
        </div>
        <div className="relative flex aspect-square items-center justify-center overflow-hidden border-2 border-[#140F0C] bg-white">
          {[["Ascender", "14%"], ["Cap height", "24%"], ["x-height", "44%"], ["Baseline", "70%"], ["Descender", "84%"]].map(([n, top]) => (
            <div key={n} className="absolute right-0 left-0 border-t border-dashed border-[#FF4D1F]" style={{ top }}><span className="absolute -top-5 left-2 text-[12px] text-[#FF4D1F] [font-variation-settings:'wght'_620]">{n}</span></div>
          ))}
          <span key={c} className="absolute top-[70%] -translate-y-[78%] text-[min(56vw,330px)] leading-none [animation:ghin_.25s_ease-out] [font-variation-settings:'wght'_640,'opsz'_144]">{c}</span>
        </div>
      </div>
    </section>
  );
}

/* Licence calculator */
function Calc() {
  const [seats, setSeats] = useState(12), [views, setViews] = useState(2), [apps, setApps] = useState(true);
  const price = seats * 18 + views * 60 + (apps ? 240 : 0);
  return (
    <section aria-labelledby="calc-h" className="text-[#140F0C]" style={{ background: C.red }}>
      <div className={`${wrapX} grid items-end gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <h2 id="calc-h" className={H2}>One price for a typeface, everywhere you use it.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55]">Desktop, web and app licences quoted together, for every foundry we work with. A sample family:</p>
        </div>
        <div className="space-y-6 text-[16px] [font-variation-settings:'wght'_620]">
          <label className="block"><span className="flex justify-between"><span>Designers using it</span><span className="tabular-nums">{seats}</span></span><input type="range" min={1} max={100} value={seats} onChange={(e) => setSeats(+e.target.value)} className="mt-2 w-full accent-[#140F0C]" /></label>
          <label className="block"><span className="flex justify-between"><span>Website visits a month</span><span className="tabular-nums">{views}M</span></span><input type="range" min={0} max={20} value={views} onChange={(e) => setViews(+e.target.value)} className="mt-2 w-full accent-[#140F0C]" /></label>
          <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" checked={apps} onChange={() => setApps(!apps)} className="h-5 w-5 accent-[#140F0C]" />Use it in our phone app</label>
          <p className="border-t-2 border-[#140F0C] pt-4 text-[64px] leading-none [font-variation-settings:'wght'_900,'wdth'_70]">${price.toLocaleString("en-US")}<span className="ml-2 text-[18px] [font-variation-settings:'wght'_500]">a year, all licences</span></p>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [["Studio", "$0", "Up to 5 people. Library, tester and desktop sync."], ["Company", "$9", "a person a month. Audits, licence buying, Figma and Office sync."], ["Enterprise", "Talk to us", "Legal reports, single sign-on, every foundry contract in one place."]];
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-6 text-[#140F0C]" style={{ background: C.paper }}>
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="pricing-h" className={H2}>Glyphhouse itself</h2>
        <div className="mt-10 grid border-t-2 border-[#140F0C] md:grid-cols-3">
          {tiers.map(([n, p, d], i) => (
            <div key={n} className={`py-7 md:px-6 ${i ? "border-t border-[#140F0C]/25 md:border-t-0 md:border-l" : ""} md:first:pl-0`}>
              <p className="text-[16px] [font-variation-settings:'wght'_700]">{n}</p>
              <p className="mt-2 text-[56px] leading-none [font-variation-settings:'wght'_850,'wdth'_75]">{p}</p>
              <p className="mt-3 text-[16px] leading-[1.5] text-[#4C443E]">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Start() {
  const [sent, setSent] = useState(false);
  return (
    <section id="start" aria-labelledby="start-h" className="scroll-mt-6 bg-[#140F0C] text-[#F3EFE6]">
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="start-h" className="text-[17vw] leading-[0.82] md:text-[140px] [font-variation-settings:'wght'_880,'wdth'_40]">What fonts do you own?</h2>
        {sent ? <p role="status" className="mt-10 text-[19px]">We&apos;ll email you when your first scan is ready. (Demo; nothing was sent.)</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 flex max-w-[620px] flex-col gap-3 sm:flex-row">
            <label className="flex-1"><span className="sr-only">Your website</span><input type="url" required placeholder="https://yourcompany.com" className="min-h-14 w-full border-2 border-[#F3EFE6] bg-transparent px-4 text-[17px] outline-none placeholder:text-[#F3EFE6]/50 focus-visible:border-[#FF4D1F]" /></label>
            <button type="submit" className="min-h-14 bg-[#FF4D1F] px-6 text-[17px] text-[#140F0C] [font-variation-settings:'wght'_750] hover:bg-[#F3EFE6]">Scan your fonts</button>
          </form>
        )}
        <p className="mt-3 text-[15px] text-[#F3EFE6]/65">Free website scan. Takes about two minutes.</p>
      </div>
    </section>
  );
}

export function Glyphhouse() {
  return (
    <div className={flex.className} style={{ background: C.red }}>
      <style>{`html,body{background:${C.red}} @keyframes ghin{from{opacity:0;transform:translateY(-70%) scale(.92)}}`}</style>
      <Hero />
      <Tester />
      <Audit />
      <Inspector />
      <Calc />
      <Pricing />
      <Faq title="Small print, made readable." lineColor={C.ink} className="bg-[#F3EFE6] text-[#140F0C]" headingClass={H2} answerClass="text-[#4C443E]" items={[
        ["Do you sell fonts?", "We buy licences on your behalf from the foundries, at their prices. We don't mark them up; you pay for Glyphhouse separately."],
        ["How does the scan find fonts in design files?", "It reads the font list inside Figma, Adobe and Office files on drives you connect. It never opens or keeps the designs themselves."],
        ["What about free fonts?", "They're tracked too. Some open licences still have conditions, and we flag them."],
        ["Can people install fonts themselves?", "From the approved library, yes, in one click. Anything else goes to whoever looks after brand."],
      ]} />
      <Start />
      <Footer name="Glyphhouse" className="bg-[#140F0C] text-[#F3EFE6]/70" />
    </div>
  );
}
