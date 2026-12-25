"use client";
import { Schibsted_Grotesk } from "next/font/google";
import { useState } from "react";
import { Faq, Footer, VideoSlot, wrapX } from "./kit";

const sans = Schibsted_Grotesk({ subsets: ["latin"], display: "swap" });
const C = { sea: "#0F4C5C", deep: "#0A3440", foam: "#F1EDE4", sand: "#E8D5B5", sun: "#FF7A59", ink: "#0E2A33", soft: "#47616A" };
const H2 = "text-[40px] leading-[0.95] font-extrabold tracking-[-0.035em] md:text-[64px]";

function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden text-[#F1EDE4]">
      <VideoSlot tint="linear-gradient(180deg,#F6B48B 0%,#E98E6E 28%,#2C6E7A 58%,#0F4C5C 100%)" shot="dawn surf break filmed from the water line, a beginner lesson popping up on soft boards, low warm sun, slow motion, 10 s loop.">
        <svg aria-hidden="true" viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute bottom-0 h-[45%] w-full opacity-50">
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${120 + k * 70} C 360 ${80 + k * 70}, 720 ${170 + k * 70}, 1440 ${110 + k * 70} V400 H0Z`} fill="#0A3440" opacity={0.25 + k * 0.15} />)}
        </svg>
      </VideoSlot>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#0A3440]/30 via-transparent to-[#0A3440]/70" />
      <header className={`${wrapX} relative z-10 flex w-full items-center justify-between pt-5`}>
        <span className="text-[24px] font-extrabold tracking-[-0.03em]">tidewell</span>
        <nav className="flex items-center gap-6 text-[15px] font-semibold"><a className="max-md:hidden" href="#tides">Tides</a><a className="max-md:hidden" href="#pricing">Pricing</a><a href="#start" className="rounded-full bg-[#F1EDE4] px-4 py-2 text-[#0E2A33] hover:bg-[#FF7A59]">Set up your school</a></nav>
      </header>
      <div className={`${wrapX} relative z-10 mt-auto w-full pb-28 md:pb-20`}>
        <h1 className="max-w-[11ch] text-[56px] leading-[0.88] font-extrabold tracking-[-0.05em] md:text-[104px] xl:text-[128px]">Book the lesson on the right tide.</h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="max-w-[44ch] text-[18px] leading-[1.5] text-[#F1EDE4]/90">Tidewell is booking software for surf schools. It only offers lesson times when the tide and wind are right for each level.</p>
          <a href="#start" className="inline-flex min-h-14 items-center rounded-full bg-[#FF7A59] px-6 text-[17px] font-bold text-[#0E2A33] hover:bg-[#F1EDE4]">Set up your school</a>
        </div>
      </div>
    </section>
  );
}

/* Tide chart that books the lesson */
const LEVELS = { beginner: { name: "Beginner", lo: 0.35, hi: 0.7, note: "Mid tide, rising. Gentle whitewater close to the beach." }, improver: { name: "Improver", lo: 0.15, hi: 0.5, note: "Low to mid. Cleaner green waves on the outer bank." }, advanced: { name: "Advanced", lo: 0.55, hi: 0.95, note: "High tide. Steeper waves breaking off the point." } };
const tide = (h: number) => 0.5 + 0.45 * Math.sin(((h - 7.2) / 12.4) * Math.PI * 2);
function Tides() {
  const [lvl, setLvl] = useState<keyof typeof LEVELS>("beginner");
  const [slot, setSlot] = useState<number | null>(null);
  const L = LEVELS[lvl];
  const slots = [7, 8.5, 10, 11.5, 13, 14.5, 16, 17.5].map((h) => ({ h, ok: tide(h + 0.75) >= L.lo && tide(h + 0.75) <= L.hi }));
  const X = (h: number) => ((h - 6) / 14) * 1000, Y = (v: number) => 220 - v * 180;
  const path = Array.from({ length: 141 }, (_, i) => { const h = 6 + i / 10; return `${i ? "L" : "M"}${X(h).toFixed(1)} ${Y(tide(h)).toFixed(1)}`; }).join(" ");
  const fmt = (h: number) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;
  return (
    <section id="tides" aria-labelledby="tides-h" className="scroll-mt-6 text-[#0E2A33]" style={{ background: C.foam }}>
      <div className={`${wrapX} py-24 md:py-32`}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="tides-h" className={H2}>Students pick a level. The tide picks the time.</h2>
          <p className="max-w-[46ch] text-[18px] leading-[1.55] text-[#47616A]">Tidewell reads the tide table for your beach and only shows slots where the water suits that lesson. Saturday, sample beach:</p>
        </div>
        <div role="radiogroup" aria-label="Lesson level" className="mt-10 inline-flex rounded-full bg-white p-1 shadow-[0_2px_10px_rgb(14_42_51/0.08)]">
          {(Object.keys(LEVELS) as (keyof typeof LEVELS)[]).map((k) => <button key={k} type="button" role="radio" aria-checked={lvl === k} onClick={() => { setLvl(k); setSlot(null); }} className={`min-h-11 rounded-full px-5 text-[15px] font-bold transition-colors duration-150 ${lvl === k ? "bg-[#0F4C5C] text-[#F1EDE4]" : "hover:bg-[#0F4C5C]/5"}`}>{LEVELS[k].name}</button>)}
        </div>
        <p className="mt-3 text-[16px] text-[#47616A]">{L.note}</p>
        <div className="mt-8 overflow-x-auto">
          <div className="min-w-[760px]">
            <svg viewBox="0 0 1000 240" className="w-full" aria-hidden="true">
              <rect x="0" y={Y(L.hi)} width="1000" height={Y(L.lo) - Y(L.hi)} fill="#FF7A59" opacity="0.14" className="transition-all duration-500" />
              <path d={`${path} L1000 240 L0 240Z`} fill="#0F4C5C" opacity="0.9" />
              <path d={path} fill="none" stroke="#0A3440" strokeWidth="3" />
              {[6, 9, 12, 15, 18].map((h) => <text key={h} x={X(h) + 4} y="236" fontSize="13" fill="#F1EDE4">{h}:00</text>)}
            </svg>
            <div className="mt-3 grid grid-cols-8 gap-2">
              {slots.map((s) => (
                <button key={s.h} type="button" disabled={!s.ok} aria-pressed={slot === s.h} onClick={() => setSlot(s.h)}
                  className={`min-h-14 rounded-[6px] border-2 text-[15px] font-bold transition-all duration-200 ${!s.ok ? "border-dashed border-[#0E2A33]/20 text-[#0E2A33]/35 line-through" : slot === s.h ? "border-[#0F4C5C] bg-[#0F4C5C] text-[#F1EDE4]" : "border-[#0F4C5C] bg-white hover:-translate-y-0.5"}`}>
                  {fmt(s.h)}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p aria-live="polite" className="mt-5 min-h-[28px] text-[18px] font-bold">{slot !== null ? `${L.name} lesson, Saturday ${fmt(slot)}. 4 of 8 spots left, wetsuit included.` : `${slots.filter((s) => s.ok).length} good slots on Saturday for ${L.name.toLowerCase()}s.`}</p>
      </div>
    </section>
  );
}

/* Wetsuit rack */
const SIZES = ["XS", "S", "M", "MT", "L", "XL", "XXL"];
function Rack() {
  const stock = [4, 8, 10, 6, 9, 5, 2];
  const booked = [2, 6, 9, 3, 4, 5, 1];
  return (
    <section aria-labelledby="rack-h" className="bg-[#0F4C5C] text-[#F1EDE4]">
      <div className={`${wrapX} grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]`}>
        <div>
          <h2 id="rack-h" className={H2}>Every booking comes with the right wetsuit.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#F1EDE4]/80">Students give their height and weight when they book. Tidewell assigns a suit and board, and warns you before Saturday runs out of mediums.</p>
        </div>
        <div className="flex items-end justify-between gap-2 border-b-4 border-[#E8D5B5] pb-0">
          {SIZES.map((s, i) => {
            const left = stock[i] - booked[i];
            return (
              <div key={s} className="flex flex-1 flex-col items-center">
                <span className={`mb-2 text-[13px] font-bold ${left <= 1 ? "text-[#FF7A59]" : "text-[#F1EDE4]/70"}`}>{left} left</span>
                <div className="flex w-full flex-col-reverse items-center gap-[3px]">
                  {Array.from({ length: stock[i] }, (_, k) => <span key={k} className="h-[14px] w-[80%] rounded-t-[10px] [animation:twin_.4s_ease-out_both]" style={{ background: k < booked[i] ? "#FF7A59" : "#0A3440", animationDelay: `${k * 40}ms`, boxShadow: "inset 0 -2px 0 rgb(0 0 0/0.2)" }} />)}
                </div>
                <span className="mt-2 text-[16px] font-extrabold">{s}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Conditions */
function Conditions() {
  const [wind, setWind] = useState(14);
  const off = wind > 25;
  return (
    <section aria-labelledby="cond-h" className="text-[#0E2A33]" style={{ background: C.sand }}>
      <div className={`${wrapX} grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <h2 id="cond-h" className={H2}>Blown out? Everyone hears by 6 a.m.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#47616A]">Set your limits once. When the forecast crosses them, Tidewell moves the lesson to the next good tide and texts every student and instructor.</p>
          <label className="mt-8 block font-bold">
            <span className="flex justify-between"><span>Onshore wind at 9:00</span><span className="tabular-nums">{wind} km/h</span></span>
            <input type="range" min={0} max={45} value={wind} onChange={(e) => setWind(+e.target.value)} className="mt-3 w-full accent-[#0F4C5C]" />
          </label>
        </div>
        <div aria-live="polite" className={`rounded-[24px] p-6 transition-colors duration-300 md:p-8 ${off ? "bg-[#0E2A33] text-[#F1EDE4]" : "bg-white"}`}>
          <p className="text-[13px] font-bold opacity-70">Text to Maya · Sat 6:02</p>
          <p className="mt-2 text-[20px] leading-[1.4] font-semibold">{off ? "Morning, Maya. The wind is too strong for your 9:00 lesson, so we've moved you to 15:30 when it drops. Same instructor. Reply NO if that doesn't work." : "Morning, Maya! See you at 9:00. Waves are knee to waist high and the wind is light. Bring a towel and sun cream."}</p>
          <p className={`mt-4 text-[14px] font-bold ${off ? "text-[#FF7A59]" : "text-[#0F4C5C]"}`}>{off ? "Over your 25 km/h limit: 14 lessons moved" : "Within limits: lessons go ahead"}</p>
        </div>
      </div>
    </section>
  );
}

/* Instructor day */
const COACHES = [{ n: "Kai", slots: [1, 1, 0, 1, 1, 0] }, { n: "Rosa", slots: [1, 1, 1, 0, 1, 1] }, { n: "Tom", slots: [0, 1, 1, 1, 0, 1] }];
function Coaches() {
  return (
    <section aria-labelledby="coach-h" style={{ background: C.foam }}>
      <div className={`${wrapX} grid gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]`}>
        <div>
          <h2 id="coach-h" className={H2}>One coach to every six students.</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55] text-[#47616A]">Tidewell won&apos;t sell the seventh spot until another instructor is free, and keeps everyone&apos;s hours fair over the season.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-separate border-spacing-1.5 text-[14px]">
            <thead><tr><th />{["7:00", "8:30", "10:00", "11:30", "13:00", "14:30"].map((h) => <th key={h} scope="col" className="font-semibold text-[#47616A]">{h}</th>)}</tr></thead>
            <tbody>{COACHES.map((c) => (
              <tr key={c.n}><th scope="row" className="pr-3 text-left text-[17px] font-extrabold">{c.n}</th>
                {c.slots.map((s, i) => <td key={i} className={`h-12 rounded-[6px] text-center text-[13px] font-bold ${s ? "bg-[#0F4C5C] text-[#F1EDE4]" : "border-2 border-dashed border-[#0E2A33]/15 text-[#0E2A33]/40"}`}>{s ? "6 / 6" : "free"}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-6 bg-[#FF7A59] text-[#0E2A33]">
      <div className={`${wrapX} grid items-end gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1fr]`}>
        <h2 id="pricing-h" className={H2}>2% of each booking. Nothing in the flat months.</h2>
        <p className="max-w-[44ch] text-[19px] leading-[1.5]">No monthly fee, so a quiet February costs nothing. Card fees are passed on at cost. Includes the booking page, texts, wetsuit tracking and payroll export.</p>
      </div>
    </section>
  );
}

function Start() {
  const [sent, setSent] = useState(false);
  return (
    <section id="start" aria-labelledby="start-h" className="scroll-mt-6 relative overflow-hidden bg-[#0A3440] text-[#F1EDE4]">
      <div className={`${wrapX} py-24 md:py-32`}>
        <h2 id="start-h" className="max-w-[12ch] text-[56px] leading-[0.88] font-extrabold tracking-[-0.05em] md:text-[112px]">See you at low tide.</h2>
        {sent ? <p role="status" className="mt-8 text-[19px] font-bold">We&apos;ll email you a setup link. (Demo; nothing was sent.)</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 flex max-w-[620px] flex-col gap-3 sm:flex-row">
            <label className="flex-1"><span className="sr-only">Email</span><input type="email" required placeholder="hello@yoursurfschool.com" className="min-h-14 w-full rounded-full bg-[#F1EDE4] px-5 text-[17px] text-[#0E2A33] outline-none focus-visible:ring-4 focus-visible:ring-[#FF7A59]" /></label>
            <button type="submit" className="min-h-14 rounded-full bg-[#FF7A59] px-6 text-[17px] font-bold text-[#0E2A33] hover:bg-[#F1EDE4]">Set up your school</button>
          </form>
        )}
        <p className="mt-3 text-[15px] text-[#F1EDE4]/70">Tell us your beach. We load its tide table for you.</p>
      </div>
    </section>
  );
}

export function Tidewell() {
  return (
    <div className={`${sans.className} text-[#0E2A33]`} style={{ background: C.foam }}>
      <style>{`html,body{background:${C.deep}} @keyframes twin{from{opacity:0;transform:translateY(6px)}}`}</style>
      <Hero />
      <Tides />
      <Rack />
      <Conditions />
      <Coaches />
      <Pricing />
      <Faq title="Questions from the beach hut." lineColor={C.ink} className="text-[#0E2A33]" headingClass={H2} answerClass="text-[#47616A]" items={[
        ["Where do the tide times come from?", "From the national tide tables for the nearest port, adjusted for your beach. You can tweak the windows per level."],
        ["Can students book a whole week?", "Yes. Week courses book the best tide each day, so the start time moves with the water."],
        ["What happens to the money when a lesson is moved?", "Nothing. The booking moves with it. If they can't make the new time, they get a credit or a refund, your choice."],
        ["Does it handle board and wetsuit hire on its own?", "Yes, as a separate item with its own sizes and stock."],
      ]} />
      <Start />
      <Footer name="Tidewell" className="bg-[#0A3440] text-[#F1EDE4]/70" />
    </div>
  );
}
