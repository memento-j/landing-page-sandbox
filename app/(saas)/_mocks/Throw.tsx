"use client";
import { Onest, Smooch_Sans } from "next/font/google";
import { useState } from "react";
import { Faq, Footer, VideoSlot, wrapX } from "./kit";

const display = Smooch_Sans({ subsets: ["latin"], weight: ["700", "900"], display: "swap" });
const sans = Onest({ subsets: ["latin"], display: "swap" });
const C = { clay: "#B5653A", slip: "#EFE6DA", teal: "#2E7D7A", char: "#2B2522", soft: "#5D524C", bisque: "#E3C9A8" };
const H2 = `${display.className} text-[56px] leading-[0.82] font-black uppercase tracking-[-0.01em] md:text-[92px]`;

function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden text-[#EFE6DA]">
      <VideoSlot tint="radial-gradient(ellipse at 60% 55%, #C77A4A 0%, #7A4128 40%, #2B2522 85%)" shot="close-up of wet hands centring clay on a spinning wheel, slip running between fingers, warm tungsten light, shallow focus, slow motion, 10 s loop." />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#2B2522]/80 via-[#2B2522]/30 to-transparent" />
      <header className={`${wrapX} relative z-10 flex w-full items-center justify-between pt-5`}>
        <span className={`${display.className} text-[34px] leading-none font-black uppercase`}>Throw</span>
        <nav className="flex items-center gap-6 text-[15px] font-medium"><a className="max-md:hidden" href="#kiln">The kiln</a><a className="max-md:hidden" href="#pricing">Pricing</a><a href="#start" className="rounded-full border border-[#EFE6DA]/70 px-4 py-2 hover:bg-[#EFE6DA] hover:text-[#2B2522]">Try it free</a></nav>
      </header>
      <div className={`${wrapX} relative z-10 my-auto w-full py-16`}>
        <h1 className={`${display.className} max-w-[8ch] text-[96px] leading-[0.78] font-black uppercase md:text-[168px] xl:text-[200px]`}>Less admin<br />more clay</h1>
        <p className="mt-6 max-w-[40ch] text-[19px] leading-[1.5] text-[#EFE6DA]/90">Throw runs the business side of a pottery studio: memberships, classes, shelf space and the kiln queue. You get your evenings back for the wheel.</p>
        <a href="#start" className="mt-8 inline-flex min-h-14 items-center rounded-full bg-[#EFE6DA] px-6 text-[17px] font-bold text-[#2B2522] hover:bg-[#E3C9A8]">Try it free for a month</a>
      </div>
    </section>
  );
}

/* Kiln loader */
type Piece = { id: number; who: string; kind: string; w: number; h: number };
const PIECES: Piece[] = [
  { id: 1, who: "Ana", kind: "Bowl", w: 54, h: 30 }, { id: 2, who: "Ben", kind: "Vase", w: 30, h: 70 }, { id: 3, who: "Cleo", kind: "Mug", w: 30, h: 36 }, { id: 4, who: "Cleo", kind: "Mug", w: 30, h: 36 },
  { id: 5, who: "Dev", kind: "Platter", w: 90, h: 16 }, { id: 6, who: "Eli", kind: "Jar", w: 40, h: 50 }, { id: 7, who: "Fay", kind: "Planter", w: 50, h: 44 }, { id: 8, who: "Gus", kind: "Cup", w: 24, h: 30 },
  { id: 9, who: "Hana", kind: "Bowl", w: 46, h: 26 }, { id: 10, who: "Ivo", kind: "Bottle", w: 28, h: 64 },
];
const SHELF_W = 260;
function Kiln() {
  const [loaded, setLoaded] = useState<number[]>([1, 2, 3, 4, 5, 6, 9]);
  const shelves: Piece[][] = [[], [], []];
  const widths = [0, 0, 0];
  loaded.forEach((id) => { const p = PIECES.find((x) => x.id === id)!; const s = widths.findIndex((w) => w + p.w + 6 <= SHELF_W); if (s >= 0) { shelves[s].push(p); widths[s] += p.w + 6; } });
  const used = widths.reduce((a, b) => a + b, 0) / (SHELF_W * 3);
  const toggle = (id: number) => setLoaded((l) => (l.includes(id) ? l.filter((x) => x !== id) : widths.some((w) => w + PIECES.find((x) => x.id === id)!.w + 6 <= SHELF_W) ? [...l, id] : l));
  return (
    <section id="kiln" aria-labelledby="kiln-h" className="scroll-mt-6 text-[#2B2522]" style={{ background: C.slip }}>
      <div className={`${wrapX} grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <h2 id="kiln-h" className={H2}>Fire it when it&apos;s full</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#5D524C]">Members drop pieces on the bisque shelf and Throw keeps the queue. The kiln gets fired when it&apos;s worth the electricity, and everyone gets a message when their work comes out. Tap pieces to load them:</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {PIECES.map((p) => (
              <li key={p.id}><button type="button" aria-pressed={loaded.includes(p.id)} onClick={() => toggle(p.id)} className={`min-h-11 rounded-full border-2 px-3 text-[15px] font-semibold transition-colors duration-150 ${loaded.includes(p.id) ? "border-[#B5653A] bg-[#B5653A] text-white" : "border-[#2B2522]/25 hover:border-[#2B2522]"}`}>{p.who}&apos;s {p.kind.toLowerCase()}</button></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="relative mx-auto aspect-[1/1.1] max-w-[420px] rounded-t-[180px] border-[14px] border-[#5D524C] bg-[#2B2522] p-8 pt-20" style={{ boxShadow: `inset 0 0 ${40 + used * 80}px rgb(255 140 60/${0.15 + used * 0.5})` }}>
            <div className="flex h-full flex-col justify-end gap-3">
              {shelves.map((s, i) => (
                <div key={i} className="flex flex-1 items-end gap-[6px] border-b-[6px] border-[#8A7C72] px-1">
                  {s.map((p) => <span key={p.id} title={`${p.who}'s ${p.kind}`} className="rounded-t-[10px] [animation:thin_.35s_cubic-bezier(.2,1.3,.4,1)]" style={{ width: `${(p.w / SHELF_W) * 100}%`, height: p.h * 1.1, background: C.bisque, borderRadius: p.kind === "Bowl" || p.kind === "Platter" ? "0 0 40px 40px" : p.kind === "Vase" || p.kind === "Bottle" ? "40% 40% 8px 8px" : "6px 6px 4px 4px" }} />)}
                </div>
              ))}
            </div>
          </div>
          <p aria-live="polite" className="mt-5 text-center text-[18px] font-bold">Bisque firing Thursday · {Math.round(used * 100)}% full{used > 0.8 ? " · ready to fire" : ""}</p>
        </div>
      </div>
    </section>
  );
}

/* Piece tracker */
const STAGES = ["Thrown", "Trimmed", "Bisque", "Glazed", "Done"];
function Tracker() {
  const [stage, setStage] = useState(2);
  return (
    <section aria-labelledby="track-h" className="bg-[#2B2522] text-[#EFE6DA]">
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="track-h" className={`${H2} max-w-[14ch]`}>&ldquo;Where&apos;s my mug?&rdquo; answered</h2>
        <p className="mt-5 max-w-[48ch] text-[18px] leading-[1.55] text-[#EFE6DA]/80">Every piece gets a tag when it&apos;s thrown. Members follow it from the wheel to the glaze shelf on their phone, and stop asking at the front desk.</p>
        <ol className="mt-12 grid grid-cols-5 gap-1">
          {STAGES.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => setStage(i)} aria-current={stage === i ? "step" : undefined} className="block w-full text-left">
                <span className="block h-3 transition-colors duration-300" style={{ background: i <= stage ? C.clay : "#4A403B" }} />
                <span className={`mt-3 block text-[14px] font-bold md:text-[17px] ${i <= stage ? "" : "text-[#EFE6DA]/50"}`}>{s}</span>
              </button>
            </li>
          ))}
        </ol>
        <div aria-live="polite" className="mt-8 max-w-[460px] rounded-[16px] bg-[#EFE6DA] p-5 text-[#2B2522]">
          <p className="text-[13px] font-semibold text-[#5D524C]">Message to Cleo</p>
          <p className="mt-1 text-[18px] leading-[1.4] font-semibold">{["Your two mugs are on the drying rack, tagged C-114 and C-115.", "Trimmed and drying. They go in the bisque firing on Thursday.", "Out of the bisque kiln and on the glaze shelf. Come and glaze any time.", "Glazed with Tide Pool. Glaze firing on Monday.", "Your mugs are done! They're on the pickup shelf, top row."][stage]}</p>
        </div>
      </div>
    </section>
  );
}

/* Glaze library */
const GLAZES = [{ n: "Tide Pool", a: "#2E7D7A", b: "#9CC8B8" }, { n: "Oatmeal", a: "#D9C7A7", b: "#B59C78" }, { n: "Tenmoku", a: "#3A1E12", b: "#8A4B22" }, { n: "Shino", a: "#E7C3A0", b: "#C46A3A" }, { n: "Celadon", a: "#A9C7B5", b: "#DCE9DF" }, { n: "Chun Blue", a: "#5D7FB7", b: "#B7C8E8" }];
function Glazes() {
  const [g, setG] = useState(0);
  const G = GLAZES[g];
  return (
    <section aria-labelledby="glaze-h" style={{ background: C.bisque }}>
      <div className={`${wrapX} grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[1.1fr_0.9fr]`}>
        <div>
          <h2 id="glaze-h" className={H2}>Every glaze, with a photo of it fired</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#5D524C]">The studio&apos;s glaze library lives in Throw: recipes, test tiles and members&apos; pieces, so nobody glazes blind.</p>
          <div role="radiogroup" aria-label="Glaze" className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {GLAZES.map((x, i) => <button key={x.n} type="button" role="radio" aria-checked={g === i} onClick={() => setG(i)} className={`aspect-square rounded-[10px] border-4 transition-transform duration-150 hover:scale-[1.04] ${g === i ? "border-[#2B2522]" : "border-transparent"}`} style={{ background: `linear-gradient(160deg, ${x.b}, ${x.a})` }}><span className="sr-only">{x.n}</span></button>)}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 240 260" className="h-[300px] w-auto" role="img" aria-label={`A vase glazed in ${G.n}`}>
            <defs><linearGradient id="gz" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={G.b} /><stop offset="0.7" stopColor={G.a} /></linearGradient></defs>
            <path d="M95 20h50v18c0 14 40 30 40 92 0 70-34 110-65 110s-65-40-65-110c0-62 40-78 40-92z" fill="url(#gz)" />
            <path d="M55 210c20 26 45 30 65 30s45-4 65-30v18c-12 14-35 22-65 22s-53-8-65-22z" fill={C.bisque} opacity="0.85" />
            <ellipse cx="90" cy="100" rx="10" ry="34" fill="#fff" opacity="0.18" />
          </svg>
          <p className={`${display.className} text-[44px] font-black uppercase`}>{G.n}</p>
          <p className="text-[15px] text-[#5D524C]">Cone 6 · stoneware · 14 member pieces</p>
        </div>
      </div>
    </section>
  );
}

/* Classes */
const CLASSES = [["Wheel basics", "Tue 18:30 · 6 weeks", 8, 2], ["Hand building", "Wed 10:00 · 4 weeks", 10, 6], ["Glazing night", "Thu 19:00 · one-off", 12, 0], ["Date night on the wheel", "Fri 19:30 · one-off", 8, 3]] as const;
function Classes() {
  return (
    <section aria-labelledby="class-h" className="text-[#2B2522]" style={{ background: C.slip }}>
      <div className={`${wrapX} grid gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]`}>
        <div>
          <h2 id="class-h" className={H2}>Classes that fill themselves</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#5D524C]">A booking page with your studio&apos;s name on it, waiting lists that move automatically, and clay and firing fees added at checkout.</p>
        </div>
        <ul className="divide-y divide-[#2B2522]/15 border-y border-[#2B2522]/15">
          {CLASSES.map(([n, when, cap, left]) => (
            <li key={n} className="flex items-center justify-between gap-4 py-5">
              <div><p className="text-[20px] font-bold">{n}</p><p className="text-[15px] text-[#5D524C]">{when}</p></div>
              <div className="text-right">
                <div className="flex justify-end gap-[3px]" aria-hidden="true">{Array.from({ length: cap }, (_, k) => <span key={k} className="h-4 w-2 rounded-full" style={{ background: k < cap - left ? C.clay : "#2B252226" }} />)}</div>
                <p className={`mt-1 text-[14px] font-bold ${left ? "" : "text-[#B5653A]"}`}>{left ? `${left} spots left` : "Full · 4 waiting"}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-6 bg-[#2E7D7A] text-[#EFE6DA]">
      <div className={`${wrapX} grid items-end gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <h2 id="pricing-h" className={H2}>$39 a month<br />unlimited members</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#EFE6DA]/90">Memberships, classes, the kiln queue and the glaze library. Card fees passed on at cost. No contract.</p>
        </div>
        <p className={`${display.className} text-[140px] leading-[0.75] font-black md:text-[200px]`}>$39</p>
      </div>
    </section>
  );
}

function Start() {
  const [sent, setSent] = useState(false);
  return (
    <section id="start" aria-labelledby="start-h" className="scroll-mt-6 text-[#EFE6DA]" style={{ background: C.clay }}>
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="start-h" className={`${display.className} max-w-[10ch] text-[88px] leading-[0.78] font-black uppercase md:text-[170px]`}>Back to the wheel</h2>
        {sent ? <p role="status" className="mt-8 text-[19px] font-bold">Check your inbox for a setup link. (Demo; nothing was sent.)</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 flex max-w-[620px] flex-col gap-3 sm:flex-row">
            <label className="flex-1"><span className="sr-only">Email</span><input type="email" required placeholder="hello@yourstudio.com" className="min-h-14 w-full rounded-full bg-[#EFE6DA] px-5 text-[17px] text-[#2B2522] outline-none focus-visible:ring-4 focus-visible:ring-[#2B2522]/40" /></label>
            <button type="submit" className="min-h-14 rounded-full bg-[#2B2522] px-6 text-[17px] font-bold hover:bg-[#3D3430]">Try it free for a month</button>
          </form>
        )}
        <p className="mt-3 text-[15px] text-[#EFE6DA]/85">We&apos;ll move your members over from a spreadsheet for you.</p>
      </div>
    </section>
  );
}

export function Throw() {
  return (
    <div className={`${sans.className} text-[#2B2522]`} style={{ background: C.slip }}>
      <style>{`html,body{background:${C.char}} @keyframes thin{from{opacity:0;transform:translateY(-30px)}}`}</style>
      <Hero />
      <Kiln />
      <Tracker />
      <Glazes />
      <Classes />
      <Pricing />
      <Faq title="Asked over the wedging table" lineColor={C.char} className="text-[#2B2522]" headingClass={H2} answerClass="text-[#5D524C]" items={[
        ["Can members book wheel time?", "Yes. Set how many wheels you have and members book them by the hour, inside their membership."],
        ["How do firing fees work?", "Charge by shelf space, by weight or a flat fee per piece. Throw adds it when the piece goes in the queue."],
        ["Do the piece tags need special labels?", "No. Any sticker with a number works, or members can snap a photo of the piece instead."],
        ["Can I sell clay and tools?", "Yes, at the front desk or online, with stock counts."],
      ]} />
      <Start />
      <Footer name="Throw" className="bg-[#2B2522] text-[#EFE6DA]/70" />
    </div>
  );
}
