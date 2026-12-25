"use client";
import { Barlow, Big_Shoulders_Stencil } from "next/font/google";
import { useEffect, useMemo, useState } from "react";
import { Faq, Footer, useReducedMotion, wrapX } from "./kit";

const stencil = Big_Shoulders_Stencil({ subsets: ["latin"], weight: ["700", "900"], display: "swap", adjustFontFallback: false });
const sans = Barlow({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });
const C = { floor: "#D9D6CF", kraft: "#C8A27A", kraftDark: "#A88158", ink: "#1C1A17", yellow: "#FFD400", soft: "#4D4842" };
const H2 = `${stencil.className} text-[46px] leading-[0.9] font-black uppercase md:text-[76px]`;

type Item = { name: string; w: number; h: number; c: string };
const ORDERS: { id: string; items: Item[] }[] = [
  { id: "4182", items: [{ name: "Mug", w: 70, h: 80, c: "#E9DFC9" }, { name: "Coffee, 250 g", w: 60, h: 100, c: "#2F5D50" }, { name: "Notebook", w: 110, h: 26, c: "#D7263D" }, { name: "Candle", w: 50, h: 60, c: "#F2B134" }] },
  { id: "4183", items: [{ name: "Tee, folded", w: 150, h: 30, c: "#3F6FB5" }, { name: "Tee, folded", w: 150, h: 30, c: "#1C1A17" }, { name: "Socks", w: 70, h: 30, c: "#E4572E" }] },
  { id: "4184", items: [{ name: "Planter", w: 120, h: 110, c: "#B5651D" }, { name: "Trowel", w: 40, h: 120, c: "#5E8C31" }, { name: "Seed packs", w: 60, h: 20, c: "#F4EAD5" }, { name: "Gloves", w: 80, h: 36, c: "#9A48D0" }, { name: "Twine", w: 50, h: 50, c: "#C9A227" }] },
];
const BOXES = [{ id: "S1", w: 180, h: 110, cost: 4.1 }, { id: "S2", w: 230, h: 130, cost: 5.2 }, { id: "M1", w: 280, h: 160, cost: 6.9 }, { id: "M2", w: 320, h: 190, cost: 8.3 }, { id: "L1", w: 400, h: 230, cost: 10.6 }];

// Shelf packing: tallest first, left to right, new shelf when a row is full
function pack(items: Item[], W: number) {
  const order = items.map((it, i) => ({ ...it, i })).sort((a, b) => b.h - a.h);
  const pos: { x: number; y: number }[] = []; let x = 0, y = 0, row = 0;
  for (const it of order) { if (x + it.w > W) { y += row; x = 0; row = 0; } pos[it.i] = { x, y }; x += it.w + 2; row = Math.max(row, it.h + 2); }
  return { pos, height: y + row };
}
function pickBox(items: Item[]) { for (const b of BOXES) { if (items.some((it) => it.w > b.w)) continue; if (pack(items, b.w).height <= b.h) return b; } return BOXES[BOXES.length - 1]; }

type Phase = "drop" | "big" | "fit" | "close" | "ship";
function Packer() {
  const [o, setO] = useState(0);
  const [anim, setPhase] = useState<Phase>("drop");
  const still = useReducedMotion();
  const phase: Phase = still ? "close" : anim;
  useEffect(() => {
    if (still) return;
    const seq: [Phase, number][] = [["drop", 60], ["big", 1700], ["fit", 3200], ["close", 4600], ["ship", 6400]];
    const ts = seq.map(([p, t]) => setTimeout(() => setPhase(p), t));
    ts.push(setTimeout(() => { setPhase("drop"); setO((x) => (x + 1) % ORDERS.length); }, 7300));
    return () => ts.forEach(clearTimeout);
  }, [o, still]);
  const order = ORDERS[o], big = BOXES[BOXES.length - 1], best = useMemo(() => pickBox(order.items), [order]);
  const box = phase === "drop" || phase === "big" ? big : best;
  const { pos } = useMemo(() => pack(order.items, box.w), [order, box]);
  const air = Math.round((1 - order.items.reduce((s, it) => s + it.w * it.h, 0) / (best.w * best.h)) * 100);
  const saved = (big.cost - best.cost).toFixed(2);
  const S = 1;
  return (
    <div className="relative">
      <div className="relative mx-auto h-[380px] w-full max-w-[560px] overflow-hidden max-sm:h-[300px]">
        <div className="absolute inset-0 origin-bottom max-sm:scale-[0.74] lg:scale-[1.18]">
        {/* conveyor */}
        <div aria-hidden="true" className="absolute right-0 bottom-0 left-0 h-6 bg-[#1C1A17]" style={{ backgroundImage: "repeating-linear-gradient(90deg, #1C1A17 0 22px, #34302B 22px 26px)" }} />
        <div className={`absolute bottom-6 left-1/2 transition-transform ease-[cubic-bezier(.6,0,.4,1)] ${phase === "ship" ? "translate-x-[140%] duration-[900ms]" : phase === "drop" ? "duration-0" : "duration-500"}`} style={{ marginLeft: -(box.w * S) / 2 - 12 }}>
          <div className="relative transition-[width,height] duration-700 ease-[cubic-bezier(.5,0,.2,1)]" style={{ width: box.w * S + 24, height: box.h * S + 12 }}>
            {/* walls */}
            <div className="absolute inset-0 border-x-[12px] border-b-[12px]" style={{ borderColor: C.kraftDark, background: "#B8915F33" }} />
            {/* items */}
            <div className="absolute right-3 bottom-3 left-3 top-0">
              {order.items.map((it, i) => (
                <div key={`${o}-${i}`} className="absolute flex items-center justify-center overflow-hidden text-center text-[11px] leading-[1.05] font-bold"
                  style={{
                    width: it.w * S, height: it.h * S, background: it.c, color: ["#E9DFC9", "#F2B134", "#F4EAD5", "#C9A227"].includes(it.c) ? C.ink : "#fff",
                    left: pos[i].x * S, bottom: pos[i].y * S,
                    transition: "left .7s cubic-bezier(.5,0,.2,1), bottom .7s cubic-bezier(.5,0,.2,1)",
                    animation: still ? undefined : `hfdrop .75s cubic-bezier(.3,0,.6,1) ${i * 0.28}s both`,
                    boxShadow: "inset 0 -3px 0 rgb(0 0 0/0.18)",
                  }}>{it.name}</div>
              ))}
            </div>
            {/* flaps */}
            <div className={`absolute -top-2 left-0 h-3 origin-left transition-transform duration-500 ${phase === "close" || phase === "ship" ? "rotate-0" : "-rotate-[100deg]"}`} style={{ width: "50%", background: C.kraft }} />
            <div className={`absolute -top-2 right-0 h-3 origin-right transition-transform duration-500 delay-150 ${phase === "close" || phase === "ship" ? "rotate-0" : "rotate-[100deg]"}`} style={{ width: "50%", background: C.kraft }} />
            {(phase === "close" || phase === "ship") && (
              <div className="absolute top-1/2 left-1/2 w-[120px] -translate-x-1/2 -translate-y-1/2 bg-white p-2 text-[10px] leading-[1.2] text-[#1C1A17] shadow [animation:hfstamp_.3s_cubic-bezier(.2,1.4,.4,1)_.4s_both]">
                <p className="font-bold">#{order.id} · BOX {best.id}</p><div className="mt-1 h-5" style={{ backgroundImage: "repeating-linear-gradient(90deg,#1C1A17 0 2px,transparent 2px 4px,#1C1A17 4px 5px,transparent 5px 8px)" }} />
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
      <div aria-live="polite" className={`${stencil.className} mx-auto mt-4 grid max-w-[560px] grid-cols-3 gap-px bg-[#1C1A17] text-center uppercase`}>
        {[["Order", `#${order.id}`], ["Box", phase === "drop" || phase === "big" ? `${big.id}?` : best.id], ["Saved", phase === "drop" || phase === "big" ? "…" : `$${saved}`]].map(([k, v]) => (
          <div key={k} className="bg-[#D9D6CF] py-2"><p className="text-[13px] font-bold tracking-[0.06em] text-[#4D4842]">{k}</p><p className="text-[30px] leading-none font-black">{v}</p></div>
        ))}
      </div>
      <p className="mx-auto mt-2 max-w-[560px] text-center text-[14px] text-[#4D4842]">{phase === "drop" || phase === "big" ? "Most packers grab the big box." : `Heft picked ${best.id}: ${air}% air instead of ${Math.round((1 - order.items.reduce((s, it) => s + it.w * it.h, 0) / (big.w * big.h)) * 100)}%.`}</p>
      {still && <button type="button" onClick={() => setO((x) => (x + 1) % ORDERS.length)} className="mx-auto mt-3 block min-h-11 border-2 border-[#1C1A17] px-4 font-bold">Next order</button>}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ background: C.floor }}>
      <div aria-hidden="true" className="h-3" style={{ backgroundImage: `repeating-linear-gradient(-45deg, ${C.yellow} 0 16px, ${C.ink} 16px 32px)` }} />
      <header className={`${wrapX} relative z-10 flex items-center justify-between pt-5`}>
        <span className={`${stencil.className} text-[30px] leading-none font-black uppercase`}>Heft</span>
        <nav className="flex items-center gap-6 text-[15px] font-medium"><a className="max-md:hidden" href="#route">How it works</a><a className="max-md:hidden" href="#pricing">Pricing</a><a href="#start" className="bg-[#FFD400] px-4 py-2 font-bold hover:bg-[#1C1A17] hover:text-[#FFD400]">Connect your shop</a></nav>
      </header>
      <div className={`${wrapX} grid gap-10 pt-10 pb-20 lg:grid-cols-[1fr_1fr] lg:items-center`}>
        <div>
          <h1 className={`${stencil.className} text-[64px] leading-[0.86] font-black uppercase md:text-[110px] xl:text-[132px]`}>Stop shipping air.</h1>
          <p className="mt-6 max-w-[44ch] text-[19px] leading-[1.5] text-[#4D4842]">Heft tells your packers which box fits each order, buys the cheapest label and prints it. Shops pay for smaller parcels and fewer broken mugs.</p>
          <a href="#start" className="mt-8 inline-flex min-h-14 items-center bg-[#1C1A17] px-6 text-[17px] font-bold text-[#FFD400] hover:bg-[#FFD400] hover:text-[#1C1A17]">Connect your shop</a>
        </div>
        <Packer />
      </div>
    </section>
  );
}

/* The box shelf */
function Shelf() {
  const use = [38, 27, 18, 9, 4, 2, 1, 1, 0];
  const names = ["S2", "S1", "M1", "Mailer", "M2", "L1", "Tube", "L2", "XL"];
  return (
    <section aria-labelledby="shelf-h" className="bg-[#1C1A17] text-[#D9D6CF]">
      <div className={`${wrapX} grid items-end gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]`}>
        <div>
          <h2 id="shelf-h" className={H2}>You stock nine boxes. Three do the work.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#D9D6CF]/80">Heft tracks which boxes actually leave the building, so you reorder the right ones and free up a shelf.</p>
        </div>
        <div className="flex h-[280px] items-end gap-2" role="img" aria-label="Share of orders by box: S2 38%, S1 27%, M1 18%, and six boxes share the remaining 17%">
          {use.map((v, i) => (
            <div key={names[i]} className="flex flex-1 flex-col items-center justify-end gap-2 h-full">
              <span className="text-[13px] font-bold tabular-nums">{v}%</span>
              <div className="w-full transition-all" style={{ height: `${Math.max(2, v * 2.4)}%`, background: i < 3 ? C.yellow : "#4D4842" }} />
              <span className={`${stencil.className} text-[16px] font-bold`}>{names[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Rate shopping */
const CARRIERS = [{ n: "Northline Ground", base: 5.9, kg: 0.9, zone: 0.6, days: "3–4" }, { n: "Parcelo", base: 4.8, kg: 1.3, zone: 0.9, days: "2–3" }, { n: "Swift Post Express", base: 9.5, kg: 0.7, zone: 0.4, days: "1" }, { n: "Courier Nine", base: 6.4, kg: 0.8, zone: 0.8, days: "2" }];
function Rates() {
  const [kg, setKg] = useState(2), [zone, setZone] = useState(3);
  const quotes = CARRIERS.map((c) => ({ ...c, price: c.base + c.kg * kg + c.zone * zone })).sort((a, b) => a.price - b.price);
  return (
    <section aria-labelledby="rates-h" style={{ background: C.floor }}>
      <div className={`${wrapX} grid gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]`}>
        <div>
          <h2 id="rates-h" className={H2}>The cheapest label, every time.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#4D4842]">Heft asks every carrier you use for a price on each parcel and buys the best one that arrives on time. Sample carriers and prices:</p>
          <div className="mt-8 space-y-5">
            <label className="block font-bold"><span className="flex justify-between"><span>Weight</span><span className="tabular-nums">{kg} kg</span></span><input type="range" min={0.5} max={10} step={0.5} value={kg} onChange={(e) => setKg(+e.target.value)} className="mt-2 w-full accent-[#1C1A17]" /></label>
            <label className="block font-bold"><span className="flex justify-between"><span>Distance zone</span><span className="tabular-nums">{zone}</span></span><input type="range" min={1} max={8} value={zone} onChange={(e) => setZone(+e.target.value)} className="mt-2 w-full accent-[#1C1A17]" /></label>
          </div>
        </div>
        <ol className="self-center">
          {quotes.map((q, i) => (
            <li key={q.n} className={`flex items-center justify-between gap-4 border-b-2 border-[#1C1A17] px-4 py-4 transition-colors duration-200 ${i === 0 ? "bg-[#FFD400]" : ""}`}>
              <span><span className="block text-[19px] font-bold">{q.n}</span><span className="text-[14px] text-[#4D4842]">{q.days} {q.days === "1" ? "day" : "days"}</span></span>
              <span className={`${stencil.className} text-[34px] font-black tabular-nums`}>${q.price.toFixed(2)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Pick route */
const BINS = [[1, 1], [6, 0], [2, 4], [7, 3], [4, 2], [0, 3], [5, 4]];
function Route() {
  const [smart, setSmart] = useState(true);
  const order = smart ? [5, 0, 2, 4, 6, 3, 1] : [0, 1, 2, 3, 4, 5, 6];
  const pts = [[0, 5], ...order.map((k) => BINS[k]), [0, 5]] as number[][];
  const dist = pts.slice(1).reduce((s, p, i) => s + Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]), 0);
  const X = (c: number) => 40 + c * 70, Y = (r: number) => 30 + r * 52;
  return (
    <section id="route" aria-labelledby="route-h" className="scroll-mt-6 bg-[#FFD400]">
      <div className={`${wrapX} grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]`}>
        <div>
          <h2 id="route-h" className={H2}>Half the walking per order.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55]">The pick list comes in the order of the shelves, not the order the customer clicked. Compare:</p>
          <div role="radiogroup" aria-label="Pick order" className="mt-7 inline-grid grid-cols-2 border-2 border-[#1C1A17]">
            {[["As ordered", false], ["Heft route", true]].map(([l, v]) => <button key={l as string} type="button" role="radio" aria-checked={smart === v} onClick={() => setSmart(v as boolean)} className={`min-h-12 px-5 text-[16px] font-bold ${smart === v ? "bg-[#1C1A17] text-[#FFD400]" : ""}`}>{l as string}</button>)}
          </div>
          <p aria-live="polite" className={`${stencil.className} mt-6 text-[48px] leading-none font-black uppercase`}>{dist * 4} m walked</p>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 600 300" className="w-full min-w-[480px]" role="img" aria-label={`Warehouse map with the pick route, ${dist * 4} metres`}>
            {Array.from({ length: 8 }, (_, c) => <rect key={c} x={X(c) - 22} y={10} width={44} height={250} fill="#1C1A17" opacity="0.1" />)}
            <polyline points={pts.map(([c, r]) => `${X(c)},${Y(r)}`).join(" ")} fill="none" stroke="#1C1A17" strokeWidth="4" strokeLinejoin="round" strokeDasharray="10 6" className="transition-all duration-500" />
            {BINS.map(([c, r], k) => <g key={k}><rect x={X(c) - 14} y={Y(r) - 14} width={28} height={28} fill="#1C1A17" /><text x={X(c)} y={Y(r) + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFD400">{order.indexOf(k) + 1}</text></g>)}
            <text x={X(0)} y={Y(5) + 6} textAnchor="middle" fontSize="13" fontWeight="700">PACK</text>
          </svg>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [n, setN] = useState(600);
  const fee = n <= 100 ? 0 : n * 0.06;
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-6 bg-[#1C1A17] text-[#D9D6CF]">
      <div className={`${wrapX} grid items-end gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <h2 id="pricing-h" className={H2}>Six cents a parcel.</h2>
          <p className="mt-5 max-w-[40ch] text-[18px] leading-[1.55] text-[#D9D6CF]/80">The first 100 orders each month are free. Most shops save more on postage in a week than Heft costs in a month.</p>
        </div>
        <label className="block font-bold">
          <span className="flex justify-between"><span>Orders a month</span><span className="tabular-nums">{n}</span></span>
          <input type="range" min={50} max={5000} step={50} value={n} onChange={(e) => setN(+e.target.value)} className="mt-3 w-full accent-[#FFD400]" />
          <p className={`${stencil.className} mt-6 text-[80px] leading-none font-black text-[#FFD400]`}>{fee ? `$${fee.toFixed(0)}` : "FREE"}<span className="ml-2 text-[22px] text-[#D9D6CF]">{fee ? "/MONTH" : ""}</span></p>
        </label>
      </div>
    </section>
  );
}

function Start() {
  const [sent, setSent] = useState(false);
  return (
    <section id="start" aria-labelledby="start-h" className="scroll-mt-6" style={{ background: C.kraft }}>
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="start-h" className={`${stencil.className} max-w-[12ch] text-[64px] leading-[0.85] font-black uppercase md:text-[140px]`}>Pack smaller tomorrow.</h2>
        {sent ? <p role="status" className="mt-8 text-[19px] font-bold">We&apos;ll email you the install link. (Demo; nothing was sent.)</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 flex max-w-[620px] flex-col gap-3 sm:flex-row">
            <label className="flex-1"><span className="sr-only">Shop email</span><input type="email" required placeholder="orders@yourshop.com" className="min-h-14 w-full border-2 border-[#1C1A17] bg-[#E9DFC9] px-4 text-[17px] outline-none focus-visible:ring-4 focus-visible:ring-[#FFD400]" /></label>
            <button type="submit" className="min-h-14 bg-[#1C1A17] px-6 text-[17px] font-bold text-[#FFD400] hover:bg-[#FFD400] hover:text-[#1C1A17]">Connect your shop</button>
          </form>
        )}
        <p className="mt-3 text-[15px] text-[#1C1A17]/75">Works with the big shop platforms. Measure your boxes once; Heft does the rest.</p>
      </div>
    </section>
  );
}

export function Heft() {
  return (
    <div className={`${sans.className} text-[#1C1A17]`} style={{ background: C.floor }}>
      <style>{`html,body{background:${C.floor}} @keyframes hfdrop{0%{transform:translateY(-420px)}70%{transform:translateY(0)}82%{transform:translateY(-14px)}100%{transform:translateY(0)}} @keyframes hfstamp{from{transform:translate(-50%,-50%) scale(1.6);opacity:0}}`}</style>
      <Hero />
      <Shelf />
      <Rates />
      <Route />
      <Pricing />
      <Faq title="From the packing bench." lineColor={C.ink} className="text-[#1C1A17]" headingClass={H2} answerClass="text-[#4D4842]" items={[
        ["How does it know the size of my products?", "Measure each product once, or import sizes from your shop. Heft learns from what packers override."],
        ["What about fragile things?", "Mark a product as fragile and Heft leaves room for padding and keeps heavy items off it."],
        ["Can packers overrule it?", "Always. They pick a different box in one tap, and Heft notes why for next time."],
        ["Which label printers work?", "Any 4×6 thermal printer, plus ordinary paper printers for the occasional label."],
      ]} />
      <Start />
      <Footer name="Heft" className="bg-[#1C1A17] text-[#D9D6CF]/75" />
    </div>
  );
}
