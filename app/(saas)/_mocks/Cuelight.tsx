"use client";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { Faq, Footer, wrapX } from "./kit";

const sans = Space_Grotesk({ subsets: ["latin"], display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const C = { black: "#0B0A0F", amber: "#FFB547", blue: "#3A6DF0", pink: "#E0457B", green: "#3DDC97", paper: "#F3EEE4", ink: "#16141C" };
const H2 = "text-[40px] leading-[0.95] font-bold tracking-[-0.04em] md:text-[64px]";

// Lighting states the GO button steps through
const CUES = [
  { n: "LX 1", note: "House to half", wash: "#1A1622", spot: 0.0, glow: "#FFB547", say: "Preshow. House lights at half." },
  { n: "LX 2", note: "House out", wash: "#07060A", spot: 0.0, glow: "#FFB547", say: "Blackout. The audience goes quiet." },
  { n: "LX 3", note: "Lamp special", wash: "#24170A", spot: 0.55, glow: "#FFB547", say: "A single lamp on the table." },
  { n: "LX 4", note: "Morning, 6 sec", wash: "#3B2A1B", spot: 0.8, glow: "#FFD38A", say: "Dawn through the window over six seconds." },
  { n: "LX 5", note: "Storm", wash: "#101A3A", spot: 0.5, glow: "#7FA2FF", say: "Blue storm wash. Sound cue 12 with it." },
  { n: "LX 6", note: "Finale", wash: "#3A0F22", spot: 1, glow: "#FF7FAA", say: "Full stage, magenta back light." },
];

function Stage({ cue }: { cue: number }) {
  const s = CUES[cue];
  return (
    <svg viewBox="0 0 800 420" className="h-full w-full" aria-hidden="true">
      <rect width="800" height="420" fill={s.wash} style={{ transition: "fill 1.2s ease" }} />
      {/* window, back wall, floor */}
      <rect x="470" y="70" width="150" height="170" fill={s.glow} opacity={0.12 + s.spot * 0.4} style={{ transition: "all 1.2s ease" }} />
      <path d="M470 155h150M545 70v170" stroke={C.black} strokeWidth="6" />
      <path d="M0 330 L800 330 L800 420 L0 420Z" fill="#000" opacity="0.35" />
      {/* table, lamp, chairs, two figures */}
      <rect x="250" y="270" width="200" height="12" fill="#2A2230" /><rect x="262" y="282" width="10" height="48" fill="#2A2230" /><rect x="428" y="282" width="10" height="48" fill="#2A2230" />
      <path d="M330 270v-40" stroke="#2A2230" strokeWidth="4" /><path d="M312 230h36l-8-24h-20z" fill={s.glow} opacity={0.4 + s.spot * 0.6} style={{ transition: "all 1.2s ease" }} />
      <circle cx="330" cy="240" r={60 + s.spot * 70} fill={s.glow} opacity={0.08 + s.spot * 0.12} style={{ transition: "all 1.2s ease" }} />
      <g fill="#120E18"><circle cx="200" cy="200" r="18" /><path d="M178 222h44l10 108h-64z" /><circle cx="520" cy="210" r="17" /><path d="M500 230h40l6 100h-52z" /></g>
      <path d="M0 0h800v24H0z" fill="#3A0F1A" /><path d="M0 0v420h40V24h720v396h40V0" fill="#2A0A12" />
    </svg>
  );
}

function Hero() {
  const box = useRef<HTMLDivElement>(null);
  const [cue, setCue] = useState(2);
  const touched = useRef(0);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const set = (x: number, y: number) => { el.style.setProperty("--x", `${x}px`); el.style.setProperty("--y", `${y}px`); };
    const r0 = el.getBoundingClientRect(); set(r0.width * 0.4, r0.height * 0.55);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const drift = (t: number) => {
      if (t > touched.current) { const r = el.getBoundingClientRect(); set(r.width * (0.45 + 0.3 * Math.sin(t / 2300)), r.height * (0.55 + 0.18 * Math.sin(t / 1700))); }
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);
    return () => cancelAnimationFrame(raf);
  }, []);
  const move = (e: React.PointerEvent) => {
    const el = box.current!; const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`); el.style.setProperty("--y", `${e.clientY - r.top}px`); touched.current = performance.now() + 3000;
  };
  const go = () => setCue((c) => (c + 1) % CUES.length);
  return (
    <section className="relative overflow-hidden text-[#F3EEE4]" style={{ background: C.black }}>
      <header className={`${wrapX} relative z-20 flex items-center justify-between pt-5`}>
        <span className="flex items-center gap-2 text-[21px] font-bold tracking-[-0.03em]"><span className="h-3 w-3 rounded-full bg-[#3DDC97] shadow-[0_0_12px_#3DDC97]" />Cuelight</span>
        <nav className="flex items-center gap-6 text-[15px]"><a className="max-md:hidden" href="#script">The script</a><a className="max-md:hidden" href="#pricing">Pricing</a><a href="#start" className="border border-[#F3EEE4]/60 px-4 py-2 font-bold hover:bg-[#F3EEE4] hover:text-[#0B0A0F]">Book a walkthrough</a></nav>
      </header>
      <div className={`${wrapX} relative z-20 grid gap-6 pt-10 lg:grid-cols-[1fr_360px] lg:items-end`}>
        <h1 className="text-[46px] leading-[0.92] font-bold tracking-[-0.045em] md:text-[76px] xl:text-[92px]">Call the show. We&apos;ll keep the book.</h1>
        <p className="text-[17px] leading-[1.5] text-[#F3EEE4]/75">Cuelight is the prompt book, cue stack and show report for stage managers, in one tablet app the whole crew can follow.</p>
      </div>
      <div className={`${wrapX} relative z-10 mt-8 grid gap-4 pb-24 lg:grid-cols-[1fr_300px]`}>
        <div ref={box} onPointerMove={move} className="cl-stage relative aspect-[800/420] overflow-hidden border border-white/10">
          <Stage cue={cue} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle 170px at var(--x) var(--y), transparent 0, transparent 40%, rgb(11 10 15/0.86) 100%)" }} />
          <p className={`${mono.className} absolute bottom-3 left-3 text-[12px] text-[#F3EEE4]/70`}>Act 1, Scene 2 · The kitchen</p>
        </div>
        <div className={`${mono.className} flex flex-col border border-white/15 bg-[#14121A] p-4 text-[13px]`}>
          <p className="text-[#F3EEE4]/60">Cue stack · LX</p>
          <ol className="mt-2 flex-1 space-y-1">
            {CUES.map((c, i) => (
              <li key={c.n} className={`flex items-center justify-between gap-2 px-2 py-1.5 transition-colors duration-200 ${i === cue ? "bg-[#3DDC97] text-[#0B0A0F]" : i === (cue + 1) % CUES.length ? "outline outline-1 outline-[#FFB547] text-[#FFB547]" : "text-[#F3EEE4]/55"}`}>
                <span className="font-semibold">{c.n}</span><span className="truncate">{c.note}</span>
              </li>
            ))}
          </ol>
          <p aria-live="polite" className="mt-3 min-h-[40px] text-[#F3EEE4]/80">{CUES[cue].say}</p>
          <p className="mt-2 text-[#FFB547]">Standby {CUES[(cue + 1) % CUES.length].n}</p>
          <button type="button" onClick={go} className="mt-3 min-h-16 bg-[#3DDC97] text-[26px] font-semibold tracking-[0.04em] text-[#0B0A0F] transition-transform duration-100 hover:brightness-110 active:scale-[0.97]">GO</button>
        </div>
      </div>
    </section>
  );
}

/* The prompt book: one script, cue lines for every department */
const DEPTS = [{ id: "LX", c: C.amber, name: "Lighting" }, { id: "SND", c: C.blue, name: "Sound" }, { id: "FLY", c: C.pink, name: "Flys" }, { id: "VID", c: C.green, name: "Video" }];
const SCRIPT: { who?: string; line: string; cues?: [string, string][] }[] = [
  { line: "A kitchen before dawn. RUTH sits at the table under the lamp.", cues: [["LX", "LX 3 · lamp special"]] },
  { who: "RUTH", line: "You said you'd be back by six.", cues: [["SND", "SND 11 · distant train"]] },
  { who: "DEV", line: "(entering) It's five past. The trains were stopped at Hollis.", cues: [["LX", "LX 4 · morning, 6 sec"], ["FLY", "FLY 2 · window flat out"]] },
  { who: "RUTH", line: "They're always stopped at Hollis." },
  { who: "DEV", line: "(at the window) Is that rain?", cues: [["SND", "SND 12 · storm builds"], ["LX", "LX 5 · storm"], ["VID", "VID 3 · rain on scrim"]] },
];
function Script() {
  const [on, setOn] = useState<Record<string, boolean>>({ LX: true, SND: true, FLY: true, VID: true });
  return (
    <section id="script" aria-labelledby="script-h" className="scroll-mt-6 text-[#16141C]" style={{ background: C.paper }}>
      <div className={`${wrapX} grid gap-12 py-24 md:py-32 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="script-h" className={H2}>The prompt book, with every department in the margin.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#4A4652]">Lighting, sound, flys and video write their cues on the same page. Each operator sees only their own; the stage manager sees all of them.</p>
          <fieldset className="mt-8"><legend className="text-[15px] font-bold">Show cues for</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {DEPTS.map((d) => (
                <label key={d.id} className="flex min-h-11 cursor-pointer items-center gap-2 border-2 border-[#16141C] px-3 text-[15px] font-bold has-[:checked]:bg-[#16141C] has-[:checked]:text-[#F3EEE4] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#3A6DF0]/40">
                  <input type="checkbox" className="sr-only" checked={on[d.id]} onChange={() => setOn((o) => ({ ...o, [d.id]: !o[d.id] }))} />
                  <span className="h-3 w-3" style={{ background: d.c }} />{d.name}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="bg-white p-6 shadow-[0_24px_40px_-26px_rgb(22_20_28/0.5)] md:p-10">
          <p className={`${mono.className} text-[12px] text-[#6A6672]`}>THE LAST TRAIN · Act 1, Scene 2 · page 14</p>
          <ol className="mt-6 space-y-6">
            {SCRIPT.map((s, i) => (
              <li key={i} className="grid gap-3 md:grid-cols-[1fr_210px]">
                <p className={`text-[18px] leading-[1.55] ${s.who ? "" : "italic text-[#4A4652]"}`}>{s.who && <span className="mr-2 font-bold tracking-[0.04em]">{s.who}</span>}{s.line}</p>
                <ul className="space-y-1">
                  {s.cues?.map(([d, t]) => on[d] && (
                    <li key={t} className={`${mono.className} border-l-4 bg-[#F3EEE4] px-2 py-1 text-[12px] [animation:clin_.25s_ease-out]`} style={{ borderColor: DEPTS.find((x) => x.id === d)!.c }}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* Running time, live against the plan */
const RUN = [["Act 1", 52, 54], ["Interval", 20, 23], ["Act 2", 47, 46]] as const;
function RunTime() {
  const planned = RUN.reduce((s, r) => s + r[1], 0), actual = RUN.reduce((s, r) => s + r[2], 0);
  return (
    <section aria-labelledby="run-h" className="text-[#F3EEE4]" style={{ background: C.black }}>
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="run-h" className={`${H2} max-w-[15ch]`}>Know at 9:40 if you&apos;ll be down by 10:05.</h2>
        <p className="mt-5 max-w-[50ch] text-[18px] leading-[1.55] text-[#F3EEE4]/75">Cuelight times every scene as you call it and projects the curtain-down time. Front of house sees it too.</p>
        <div className={`${mono.className} mt-12 space-y-6 text-[14px]`}>
          {[["Planned", 1], ["Tonight", 2]].map(([label, k]) => (
            <div key={label as string}>
              <p className="mb-2 text-[#F3EEE4]/70">{label} · {k === 1 ? planned : actual} min</p>
              <div className="flex h-12 gap-1">
                {RUN.map((r, i) => (
                  <div key={r[0]} className="flex items-center px-3 text-[13px] font-semibold text-[#0B0A0F]" style={{ flex: r[k as 1 | 2], background: [C.amber, "#5A5664", C.pink][i] }}>{r[0]} · {r[k as 1 | 2]}</div>
                ))}
              </div>
            </div>
          ))}
          <p className="text-[18px] text-[#3DDC97]">Curtain down 22:03, two minutes late. Interval ran three over.</p>
        </div>
      </div>
    </section>
  );
}

/* The show report writes itself */
function Report() {
  return (
    <section aria-labelledby="report-h" className="text-[#16141C]" style={{ background: C.paper }}>
      <div className={`${wrapX} grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <h2 id="report-h" className={H2}>The show report is written before the bows.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#4A4652]">Run times, holds, missed cues and your notes, laid out the way producers expect. Check it, add a line, send it from the prompt desk.</p>
        </div>
        <article className="border-t-8 border-[#16141C] bg-white p-6 shadow-[0_24px_40px_-26px_rgb(22_20_28/0.5)] md:p-8">
          <p className={`${mono.className} text-[12px] text-[#6A6672]`}>SHOW REPORT · Performance 14 · Thu 12 June</p>
          <dl className={`${mono.className} mt-5 grid grid-cols-[1fr_auto] gap-y-2 border-b border-[#16141C]/15 pb-5 text-[14px]`}>
            <dt>House open</dt><dd>19:00</dd><dt>Curtain up</dt><dd>19:32 (2 min hold, late coach)</dd><dt>Curtain down</dt><dd>22:03</dd><dt>Attendance</dt><dd>412 of 440</dd>
          </dl>
          <ul className="mt-5 space-y-3 text-[16px] leading-[1.45]">
            <li><span className="font-bold text-[#C2367F]">Flys.</span> FLY 2 went 4 seconds late; the counterweight rope is fraying, replacing tomorrow.</li>
            <li><span className="font-bold text-[#2F59C9]">Sound.</span> SND 12 storm was loud in rows A–C. Down 3 dB from Friday.</li>
            <li><span className="font-bold">Cast.</span> Understudy on for Dev in Act 2. Lovely work.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [["Fringe", "$39", "per production", "One show, up to 3 operators, all features."], ["Rep", "$129", "per month", "Unlimited productions, 20 crew, shared cue libraries."], ["Venue", "Ask us", "", "Multiple stages, front-of-house screens, on-site setup."]];
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-6 text-[#F3EEE4]" style={{ background: C.black }}>
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="pricing-h" className={H2}>Priced for the fringe and the West End.</h2>
        <div className="mt-12 grid gap-px bg-white/15 md:grid-cols-3">
          {tiers.map(([n, p, u, d], i) => (
            <div key={n} className="bg-[#0B0A0F] p-7">
              <p className={`${mono.className} text-[13px] ${i === 1 ? "text-[#3DDC97]" : "text-[#F3EEE4]/60"}`}>{n}</p>
              <p className="mt-3 text-[48px] leading-none font-bold tracking-[-0.03em]">{p}<span className="ml-2 text-[15px] font-normal text-[#F3EEE4]/70">{u}</span></p>
              <p className="mt-4 text-[16px] leading-[1.5] text-[#F3EEE4]/80">{d}</p>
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
    <section id="start" aria-labelledby="start-h" className="scroll-mt-6 relative overflow-hidden text-[#F3EEE4]" style={{ background: `radial-gradient(ellipse at 50% 0%, #3A2A12 0%, ${C.black} 60%)` }}>
      <div className={`${wrapX} py-28 text-center md:py-40`}>
        <p className={`${mono.className} text-[14px] text-[#FFB547]`}>Standby everyone.</p>
        <h2 id="start-h" className="mt-3 text-[56px] leading-[0.88] font-bold tracking-[-0.05em] md:text-[120px]">Places, please.</h2>
        {sent ? <p role="status" className="mt-8 text-[19px] font-bold">We&apos;ll be in touch to book a time. (Demo; nothing was sent.)</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mx-auto mt-10 flex max-w-[560px] flex-col gap-3 sm:flex-row">
            <label className="flex-1"><span className="sr-only">Email</span><input type="email" required placeholder="sm@yourtheatre.org" className="min-h-14 w-full border border-[#F3EEE4]/50 bg-transparent px-4 text-[17px] outline-none placeholder:text-[#F3EEE4]/50 focus-visible:border-[#3DDC97]" /></label>
            <button type="submit" className="min-h-14 bg-[#3DDC97] px-6 text-[17px] font-bold text-[#0B0A0F] hover:brightness-110">Book a walkthrough</button>
          </form>
        )}
        <p className="mt-3 text-[15px] text-[#F3EEE4]/65">A 30-minute call with a working stage manager.</p>
      </div>
    </section>
  );
}

export function Cuelight() {
  return (
    <div className={sans.className} style={{ background: C.black }}>
      <style>{`html,body{background:${C.black}} @keyframes clin{from{opacity:0;transform:translateX(-6px)}}`}</style>
      <Hero />
      <Script />
      <RunTime />
      <Report />
      <Pricing />
      <Faq title="From the prompt desk." lineColor={C.ink} className="bg-[#F3EEE4] text-[#16141C]" headingClass={H2} answerClass="text-[#4A4652]" items={[
        ["Does it fire the lighting desk?", "No, and on purpose. Cuelight tells operators when to press GO; their own desks do the firing. It can show the desk's cue number next to yours."],
        ["What if the Wi-Fi drops mid-show?", "Every tablet keeps the full book offline. Changes sync when the network comes back."],
        ["Can I import my script?", "Drop in a PDF or Final Draft file. Cuelight keeps the page numbers so your blocking notes still line up."],
        ["Do operators need accounts?", "Each operator gets a link for their department. No passwords on headset night."],
      ]} />
      <Start />
      <Footer name="Cuelight" className="bg-[#0B0A0F] text-[#F3EEE4]/70" />
    </div>
  );
}
