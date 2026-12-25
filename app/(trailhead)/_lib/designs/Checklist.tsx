"use client";
import { useEffect, useState } from "react";
import { Faq } from "../kit";
import { BrandBar, BrandFooter, C, DISPLAY, Mark, ProfileChart, S, cond, ease, font, onScrollFrame } from "../brand";
import { KnockoutHero } from "../Hero";
import { COPY, FAQ, GEAR, PACE_KEYS, PACES, Photo, SignUp, TRIPS, fmt, gearState, tripState, usePace, useWaivers } from "../shared";

/*
 * Layout 4 · Checklist
 * The page is the guide's list for Saturday. A checklist rides alongside and
 * ticks itself off as each section is read (and unticks if you scroll back).
 * Everything gets done for you except the last line, "Pack the rope", which
 * waits for you to tick it, in the list or on the rope photo.
 */
const ITEMS = ["Trip listed and booked", "Forms sent and chased", "Kit lists sent", "Day timed for the group", "Turnaround set"];
const H2 = `${DISPLAY} text-[48px] md:text-[88px] min-[100rem]:text-[96px] min-[137.5rem]:text-[128px]`;

function Box({ on, size = 26, tone = C.ink, tick = C.paper, className = "" }: { on: boolean; size?: number; tone?: string; tick?: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 26 26" width={size} height={size} className={`shrink-0 ${className}`}>
      <rect x="1.5" y="1.5" width="23" height="23" rx="3" fill={on ? tone : "transparent"} stroke={tone} strokeWidth="3" style={{ transition: "fill 200ms" }} />
      <path d="M6.5 13.5l4.5 4.5 8.5-10" fill="none" stroke={on ? tick : "transparent"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} style={{ transition: `stroke-dashoffset 380ms ${ease} 80ms` }} />
    </svg>
  );
}

function Line({ text, on }: { text: string; on: boolean }) {
  return (
    <span className={`relative transition-opacity duration-300 ${on ? "opacity-55" : ""}`}>
      {text}
      <span aria-hidden="true" className="absolute top-1/2 left-0 h-[2px] w-full origin-left bg-current" style={{ transform: `scaleX(${on ? 1 : 0})`, transition: `transform 360ms ${ease} ${on ? 220 : 0}ms` }} />
    </span>
  );
}

function Strip({ done, packed }: { done: number; packed: boolean }) {
  const all = done >= ITEMS.length;
  return (
    <div className="sticky top-[59px] z-30 flex items-center gap-3 border-b-[3px] border-[#14213D] bg-[#F2EEE6] px-5 py-2.5 lg:hidden">
      <span aria-hidden="true" className="flex gap-1.5">{[...ITEMS, "rope"].map((_, i) => <Box key={i} size={16} on={i < ITEMS.length ? i < done : packed} tone={i < ITEMS.length ? C.ink : C.glow} />)}</span>
      <span className="text-[14px] font-extrabold uppercase">{packed ? "Ready for Saturday" : all ? "Your turn: pack the rope" : `${done} of ${ITEMS.length + 1} done`}</span>
    </div>
  );
}

function List({ done, packed, setPacked, notes }: { done: number; packed: boolean; setPacked: (v: boolean) => void; notes: string[] }) {
  const all = done >= ITEMS.length;
  const progress = (done + (packed ? 1 : 0)) / (ITEMS.length + 1);
  return (
    <aside aria-label="Checklist for Saturday" className="hidden h-full lg:block">
      <div className="sticky top-[83px] m-6 rounded-[6px] border-[3px] border-[#14213D] bg-white p-6 min-[100rem]:m-8 min-[100rem]:p-8">
        <p className="text-[30px] font-black uppercase leading-none min-[100rem]:text-[40px]" style={cond(70)}>Saturday</p>
        <p className="mt-1 text-[14px] font-bold min-[100rem]:text-[16px]">Ridge traverse, 6 guests</p>
        <div aria-hidden="true" className="relative mt-4 h-[4px]" style={{ background: `repeating-linear-gradient(90deg, ${C.ink}26 0 10px, transparent 10px 18px)` }}>
          <span className="absolute inset-0" style={{ background: `repeating-linear-gradient(90deg, ${C.glow} 0 10px, transparent 10px 18px)`, clipPath: `inset(0 ${100 - progress * 100}% 0 0)`, transition: `clip-path 500ms ${ease}` }} />
        </div>
        <ul className="mt-5 grid gap-3.5 min-[100rem]:mt-6 min-[100rem]:gap-5">
          {ITEMS.map((t, i) => (
            <li key={t} className="flex items-start gap-3 text-[16px] leading-[1.3] font-bold min-[100rem]:text-[19px]">
              <Box on={i < done} className="min-[100rem]:size-[30px]" /><span className="pt-[3px]"><Line text={t} on={i < done} /><span className="sr-only">{i < done ? " (done)" : ""}</span><span className="block text-[14px] font-semibold opacity-70 tabular-nums min-[100rem]:text-[16px]">{notes[i]}</span></span>
            </li>
          ))}
          <li className={`-mx-3 rounded-[6px] px-3 py-2 transition-colors duration-500 ${all && !packed ? "bg-[#EE5A2C]/12" : ""}`}>
            <label className="flex cursor-pointer items-start gap-3 text-[16px] leading-[1.3] font-bold min-[100rem]:text-[19px]">
              <input type="checkbox" checked={packed} onChange={(e) => setPacked(e.target.checked)} className="peer sr-only" />
              <span className="rounded-[4px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#14213D]"><Box on={packed} tone={C.glow} className="min-[100rem]:size-[30px]" /></span>
              <span className="pt-[3px]"><Line text="Pack the rope" on={packed} /><span className={`block text-[14px] font-semibold text-[#C2410C] min-[100rem]:text-[16px] transition-opacity duration-300 ${all || packed ? "opacity-100" : "opacity-0"}`}>{packed ? "Ready for Saturday." : "That one's yours."}</span></span>
            </label>
          </li>
        </ul>
      </div>
    </aside>
  );
}

function Row({ id, check, children, className = "" }: { id: string; check?: number; children: React.ReactNode; className?: string }) {
  return <section id={id} data-check={check} aria-labelledby={`${id}-h`} className={`border-b-[3px] border-[#14213D] px-5 py-20 md:px-10 md:py-28 min-[100rem]:px-16 min-[100rem]:py-36 ${className}`}>{children}</section>;
}

export function Checklist() {
  const plan = usePace();
  const w = useWaivers();
  const [hire, setHire] = useState(true);
  const [done, setDone] = useState(0);
  const [packed, setPacked] = useState(false);
  const signed = w.g.filter((p) => p.w && p.m).length;
  const notes = ["6 of 6 places, deposits in", signed === w.g.length ? "All 6 signed" : `${signed} of ${w.g.length} signed${w.nudged ? ", rest reminded" : ""}`, hire ? "Helmet and harness hired" : "Everyone brings their own", `Back at the car ${fmt(plan.downAt)}`, `Turn around by ${fmt(plan.turnBy)}`];
  useEffect(() => onScrollFrame(() => {
    const rows = [...document.querySelectorAll<HTMLElement>("[data-check]")];
    setDone(rows.filter((r) => (r.querySelector("h2")?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4).length);
  }), []);
  return (
    <div className={`${font.className} bg-[#F2EEE6] text-[#14213D]`}>
      <style>{`html,body{background:${C.paper}}`}</style>
      <KnockoutHero />
      <BrandBar />
      <div className="border-t-[3px] border-[#14213D] lg:grid lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_380px] min-[100rem]:grid-cols-[1fr_440px] min-[137.5rem]:grid-cols-[1fr_500px]">
        <div className="lg:order-2"><List done={done} packed={packed} setPacked={setPacked} notes={notes} /></div>
        <div className="lg:order-1 lg:border-r-[3px] lg:border-[#14213D]">
          <Strip done={done} packed={packed} />
          <Row id="ck-season" check={0}>
            <div className="grid gap-10 min-[100rem]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[100rem]:items-center min-[100rem]:gap-16">
              <div>
                <h2 id="ck-season-h" className={`${H2} max-w-[14ch]`} style={cond(65)}>{S.season.h}</h2>
                <p className="mt-6 max-w-[48ch] text-[18px] leading-[1.5] min-[100rem]:text-[21px] font-medium">{S.season.p}</p>
              </div>
            <ul className="grid gap-3 md:grid-cols-2 min-[100rem]:gap-4">
              {TRIPS.map(([n, d, b, cap]) => (
                <li key={n} className="rounded-[6px] border-[3px] border-[#14213D] p-5 min-[100rem]:p-7">
                  <p className="text-[32px] font-black uppercase leading-none min-[100rem]:text-[42px]" style={cond(65)}>{n}</p>
                  <p className="mt-2 text-[16px] font-bold min-[100rem]:text-[18px]">{d}</p>
                  <div aria-hidden="true" className="mt-4 flex gap-1">{Array.from({ length: cap }, (_, i) => <span key={i} className={`h-3 flex-1 rounded-full ${i < b ? "bg-[#14213D]" : "bg-[#14213D]/15"}`} />)}</div>
                  <p className={`mt-3 text-[15px] font-extrabold uppercase min-[100rem]:text-[17px] ${b === cap ? "text-[#C2410C]" : ""}`}>{tripState(b, cap)}</p>
                </li>
              ))}
            </ul>
            </div>
          </Row>
          <Row id="ck-forms" check={1}>
            <div className="grid gap-10 xl:grid-cols-2 min-[100rem]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[100rem]:items-center min-[100rem]:gap-16">
              <div>
                <h2 id="ck-forms-h" className={H2} style={cond(65)}>{S.forms.h}</h2>
                <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.5] min-[100rem]:text-[21px] font-medium">{S.forms.p}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" disabled={w.nudged || !w.missing} onClick={w.remind} className="min-h-14 rounded-full bg-[#14213D] px-6 text-[15px] font-extrabold text-white uppercase transition-colors hover:bg-[#EE5A2C] hover:text-[#14213D] disabled:opacity-40">{w.nudged ? "Reminders sent" : `Remind ${w.missing} guests`}</button>
                  {w.nudged && w.missing > 0 && <button type="button" onClick={w.fastForward} className="min-h-14 rounded-full border-[3px] border-[#14213D] px-6 text-[15px] font-extrabold uppercase">Fast-forward a day</button>}
                </div>
              </div>
              <table aria-live="polite" className="w-full self-start text-left">
                <caption className="sr-only">Forms for Saturday</caption>
                <thead><tr className="border-b-[3px] border-[#14213D] text-[13px] font-extrabold uppercase min-[100rem]:text-[15px]"><th className="py-2">Guest</th><th className="py-2 text-center">Waiver</th><th className="py-2 text-center">Medical</th></tr></thead>
                <tbody>{w.g.map((p) => (
                  <tr key={p.n} className="border-b-2 border-[#14213D]/15">
                    <td className="py-3 text-[22px] font-black uppercase leading-none min-[100rem]:py-5 min-[100rem]:text-[30px]" style={cond(70)}>{p.n}</td>
                    {[p.w, p.m].map((ok, k) => <td key={k} className="py-3"><span className="flex items-center justify-center gap-2 text-[13px] font-bold min-[100rem]:text-[16px]"><Box on={ok} size={22} tone={ok ? C.pine : C.glow} className="min-[100rem]:size-[28px]" /><span className="max-sm:sr-only">{w.status(ok)}</span></span></td>)}
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </Row>
          <Row id="ck-kit" check={2} className="bg-[#24452E] text-[#F2EEE6]">
            <div className="grid gap-10 min-[100rem]:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] min-[100rem]:items-center min-[100rem]:gap-16">
            <div>
            <h2 id="ck-kit-h" className={H2} style={cond(65)}>{S.kit.h}</h2>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.5] min-[100rem]:text-[21px]">{S.kit.p}</p>
            <label className="mt-6 flex min-h-11 cursor-pointer items-center gap-3 text-[17px] font-bold"><input type="checkbox" checked={hire} onChange={() => setHire(!hire)} className="h-5 w-5 accent-[#EE5A2C]" />Guest hires a helmet and harness</label>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {GEAR.map(([n, own]) => (
                <li key={n} className="flex min-h-14 items-center gap-3 border-b-2 border-[#F2EEE6]/20 min-[100rem]:min-h-[72px]">
                  <Box on={own || hire} size={22} tone={own ? C.sky : hire ? "#FF8A5E" : C.paper} tick={C.ink} className="min-[100rem]:size-[28px]" />
                  <span className="flex-1 text-[20px] font-black uppercase leading-none min-[100rem]:text-[22px] min-[137.5rem]:text-[26px]" style={cond(75)}>{n}</span>
                  <span className="text-[14px] font-bold opacity-85 min-[100rem]:text-[16px]">{gearState(own, hire)}</span>
                </li>
              ))}
            </ul>
            </div>
          </Row>
          <Row id="ck-plan" check={3} className="bg-[#EE5A2C]">
            <div className="grid gap-x-16 min-[100rem]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[100rem]:items-end">
            <h2 id="ck-plan-h" className={`${H2} max-w-[12ch]`} style={cond(65)}>{S.plan.h}</h2>
            <div>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.5] min-[100rem]:text-[21px] font-medium">{S.plan.p}</p>
            <div role="radiogroup" aria-label="Group pace" className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              {PACE_KEYS.map((k) => <button key={k} type="button" role="radio" aria-checked={plan.pace === k} onClick={() => plan.setPace(k)} className={`min-h-12 text-[40px] font-black uppercase leading-none underline-offset-[10px] transition-colors md:text-[52px] min-[100rem]:text-[64px] ${plan.pace === k ? "text-white underline decoration-[6px]" : "text-[#14213D]/65 hover:text-[#14213D]"}`} style={cond(70)}>{PACES[k].name}</button>)}
            </div>
            </div>
            </div>
            <ProfileChart plan={plan} className="-mx-5 mt-8 md:-mx-10 min-[100rem]:-mx-16 min-[100rem]:mt-12" noteClass="px-5 md:px-10 min-[100rem]:px-16 min-[100rem]:text-[21px]" />
          </Row>
          <Row id="ck-guide" check={4}>
            <div className="grid gap-10 xl:grid-cols-[1.3fr_1fr] xl:items-center min-[100rem]:gap-16">
              <Photo name="guide" sizes="(min-width:1280px) 45vw, 100vw" className="aspect-[3/2] w-full rounded-[6px] object-cover" />
              <div>
                <h2 id="ck-guide-h" className={H2} style={cond(65)}>{S.guide.h}</h2>
                <p className="mt-5 text-[18px] leading-[1.5] min-[100rem]:text-[21px] font-medium">{S.guide.p}</p>
                <p className="mt-8 border-t-[3px] border-[#14213D] pt-4 text-[17px] font-bold min-[100rem]:text-[20px]">At {PACES[plan.pace].name.toLowerCase()} pace on the sample route, turn around by</p>
                <p className="text-[96px] leading-[0.9] font-black text-[#C2410C] tabular-nums min-[100rem]:text-[136px]" style={cond(62)}>{fmt(plan.turnBy)}</p>
              </div>
            </div>
          </Row>
          <section id="ck-rope" aria-labelledby="ck-rope-h" className="relative border-b-[3px] border-[#14213D] bg-[#14213D] text-[#F2EEE6]">
            <div className="relative">
              <Photo name="rope" sizes="(min-width:1024px) 65vw, 100vw" className="h-[72svh] min-h-[460px] w-full object-cover object-[50%_60%]" />
              <span aria-hidden="true" className={`absolute top-8 right-8 -rotate-12 rounded-[6px] border-[5px] border-[#F2EEE6] px-4 py-1 text-[44px] font-black text-[#F2EEE6] uppercase transition-[opacity,scale] duration-300 ${packed ? "scale-100 opacity-100" : "scale-125 opacity-0"}`} style={{ ...cond(70), transitionTimingFunction: ease }}>Packed</span>
            </div>
            <div className="grid gap-8 px-5 py-14 md:px-10 xl:grid-cols-[1.2fr_1fr] xl:items-end">
              <div>
                <h2 id="ck-rope-h" className={`${H2} text-[#EE5A2C]`} style={cond(62)}>{S.rope.h}</h2>
                <p className="mt-5 max-w-[46ch] text-[19px] leading-[1.5]">{S.rope.p}</p>
              </div>
              <label className="flex min-h-16 w-fit cursor-pointer items-center gap-4 rounded-full border-[3px] border-[#F2EEE6] py-3 pr-7 pl-4 text-[18px] font-extrabold uppercase transition-colors hover:bg-[#F2EEE6]/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#F2EEE6]">
                <input type="checkbox" checked={packed} onChange={(e) => setPacked(e.target.checked)} className="sr-only" />
                <Box on={packed} size={30} tone={C.glow} />{packed ? "Rope packed" : "Pack the rope"}
              </label>
            </div>
          </section>
          <section id="pricing" aria-labelledby="ck-price" className="grid border-b-[3px] border-[#14213D] xl:grid-cols-2">
            <div className="px-5 py-20 md:px-10">
              <p aria-hidden="true" className="text-[180px] leading-[0.8] font-black text-[#EE5A2C] md:text-[260px]" style={cond(62)}>$2</p>
              <h2 id="ck-price" className={`${DISPLAY} mt-4 text-[36px] md:text-[54px]`} style={cond(70)}>{COPY.price}</h2>
              <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.5] min-[100rem]:text-[21px] font-medium">{COPY.priceBody}</p>
            </div>
            <Photo name="hut" sizes="(min-width:1280px) 35vw, 100vw" className="h-full min-h-[360px] w-full object-cover object-[35%_50%]" />
          </section>
          <div className="border-b-[3px] border-[#14213D] bg-[#A9C8DD]">
            <Faq title={S.faq} items={FAQ} lineColor={C.ink} headingClass={`${DISPLAY} text-[48px] md:text-[80px] [font-variation-settings:'wdth'_65]`} />
          </div>
          <section id="start" aria-labelledby="ck-start" className="bg-[#EE5A2C] px-5 py-24 md:px-10 md:py-32">
            <Mark className="h-16 w-16" />
            <h2 id="ck-start" className={`${DISPLAY} mt-6 text-[64px] md:text-[140px]`} style={cond(62)}>{COPY.close}</h2>
            <SignUp formClass="mt-10 max-w-[640px]" inputClass="min-h-14 rounded-full bg-[#F2EEE6] px-5 text-[17px] text-[#14213D] outline-none focus-visible:ring-4 focus-visible:ring-[#14213D]" buttonClass="min-h-14 rounded-full bg-[#14213D] px-7 text-[16px] font-extrabold text-white uppercase hover:bg-white hover:text-[#14213D]" doneClass="mt-10 text-[19px] font-bold" />
            <p className="mt-4 text-[16px] font-semibold">{COPY.free}</p>
          </section>
        </div>
      </div>
      <BrandFooter />
    </div>
  );
}
