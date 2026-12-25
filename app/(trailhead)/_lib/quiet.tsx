"use client";
import { BrandBar, BrandFooter, C, cond, ease, font } from "./brand";
import { KnockoutHero } from "./Hero";
import { FAQ, GEAR, PACE_KEYS, PACES, SignUp, TRIPS, fmt, gearState, tripState, usePace, useWaivers } from "./shared";

/*
 * Quiet building blocks for the page below the hero (_lib/designs/Daylight.tsx).
 * The hero is the loud part of the page; everything here is ink on paper,
 * hairlines and one accent, so the copy reads first. Colours come from
 * currentColor wherever they can, so a block works on any background.
 */

export const H = "text-[34px] leading-[1.06] font-extrabold tracking-[-0.015em] md:text-[46px] min-[100rem]:text-[58px] min-[137.5rem]:text-[68px]";
export const BODY = "text-[18px] leading-[1.6] md:text-[19px] min-[100rem]:text-[22px] min-[137.5rem]:text-[24px]";
export const HC = cond(80);

type Plan = ReturnType<typeof usePace>;
type Waivers = ReturnType<typeof useWaivers>;

/** Page shell: the untouched hero, the brand bar, the page, the brand footer. */
export function Shell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`${font.className} bg-[#F2EEE6] text-[#14213D]`}>
      <style>{`html,body{background:${C.paper}}`}</style>
      <KnockoutHero />
      <BrandBar />
      <div className={className}>{children}</div>
      <BrandFooter />
    </div>
  );
}

export function Tick({ on, tone }: { on: boolean; tone?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[18px] shrink-0 min-[100rem]:size-[22px]" style={{ color: tone }}>
      <rect x="1.25" y="1.25" width="17.5" height="17.5" rx="4" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" style={{ transition: "fill 200ms" }} />
      <path d="M5.5 10.5l3 3 6-7" fill="none" stroke={on ? C.paper : "transparent"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} style={{ transition: `stroke-dashoffset 300ms ${ease} 60ms` }} />
    </svg>
  );
}

export function Trips({ className = "" }: { className?: string }) {
  return (
    <ul className={`border-t border-current/25 ${className}`}>
      {TRIPS.map(([n, d, b, cap]) => (
        <li key={n} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 border-b border-current/15 py-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,0.8fr)]">
          <p className="text-[18px] font-bold min-[100rem]:text-[21px]">{n}<span className="block text-[15px] font-medium opacity-70 min-[100rem]:text-[17px]">{d}</span></p>
          <span aria-hidden="true" className="hidden gap-[3px] sm:flex">{Array.from({ length: cap }, (_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i < b ? "bg-current" : "bg-current/15"}`} />)}</span>
          <p className={`text-right text-[15px] font-semibold min-[100rem]:text-[17px] ${b === cap ? "text-[#C2410C]" : ""}`}>{tripState(b, cap)}</p>
        </li>
      ))}
    </ul>
  );
}

export function Forms({ w }: { w: Waivers }) {
  return (
    <div>
      <table aria-live="polite" className="w-full text-left">
        <caption className="sr-only">Forms for Saturday</caption>
        <thead><tr className="border-b border-current/30 text-[14px] min-[100rem]:text-[16px]"><th className="py-2 font-semibold opacity-70">Guest</th><th className="py-2 font-semibold opacity-70">Waiver</th><th className="py-2 font-semibold opacity-70">Medical form</th></tr></thead>
        <tbody>{w.g.map((p) => (
          <tr key={p.n} className="border-b border-current/15">
            <td className="py-3 pr-3 text-[17px] font-bold min-[100rem]:text-[19px]">{p.n}</td>
            {[p.w, p.m].map((ok, k) => <td key={k} className="py-3"><span className="flex items-center gap-2 text-[15px] min-[100rem]:text-[17px]"><Tick on={ok} tone={ok ? C.pine : "#C2410C"} />{w.status(ok)}</span></td>)}
          </tr>
        ))}</tbody>
      </table>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" disabled={w.nudged || !w.missing} onClick={w.remind} className="min-h-12 rounded-full bg-[#14213D] px-6 text-[15px] font-bold text-[#F2EEE6] transition-colors duration-200 hover:bg-[#24452E] disabled:opacity-40 min-[100rem]:text-[17px]">{w.nudged ? "Reminders sent" : `Remind ${w.missing} guests`}</button>
        {w.nudged && w.missing > 0 && <button type="button" onClick={w.fastForward} className="min-h-12 rounded-full border-2 border-current px-6 text-[15px] font-bold transition-colors duration-200 hover:bg-current/5 min-[100rem]:text-[17px]">Fast-forward a day</button>}
      </div>
    </div>
  );
}

export function Kit({ hire, setHire }: { hire: boolean; setHire: (v: boolean) => void }) {
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[17px] font-semibold min-[100rem]:text-[19px]"><input type="checkbox" checked={hire} onChange={() => setHire(!hire)} className="size-5 accent-[#14213D]" />Guest hires a helmet and harness</label>
      <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
        {GEAR.map(([n, own]) => (
          <li key={n} className="flex min-h-12 items-center gap-3 border-b border-current/15 text-[17px] min-[100rem]:min-h-14 min-[100rem]:text-[19px]">
            <Tick on={own || hire} tone={!own && hire ? "#C2410C" : undefined} />
            <span className="flex-1">{n}</span>
            <span className="text-[14px] opacity-70 min-[100rem]:text-[16px]">{gearState(own, hire)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Pace({ plan }: { plan: Plan }) {
  return (
    <div role="radiogroup" aria-label="Group pace" className="inline-flex rounded-full border-2 border-current p-1">
      {PACE_KEYS.map((k) => <button key={k} type="button" role="radio" aria-checked={plan.pace === k} onClick={() => plan.setPace(k)} className={`min-h-11 rounded-full px-5 text-[16px] font-bold transition-colors duration-200 min-[100rem]:px-7 min-[100rem]:text-[18px] ${plan.pace === k ? "bg-[#14213D] text-[#F2EEE6]" : "hover:bg-current/10"}`}>{PACES[k].name}</button>)}
    </div>
  );
}

export function Turn({ plan, className = "" }: { plan: Plan; className?: string }) {
  return (
    <div className={`border-t border-current/30 pt-4 ${className}`}>
      <p className="text-[16px] font-semibold min-[100rem]:text-[18px]">At {PACES[plan.pace].name.toLowerCase()} pace on the sample route, turn around by</p>
      <p className="mt-1 text-[64px] leading-none font-black text-[#C2410C] tabular-nums min-[100rem]:text-[84px]" style={cond(70)}>{fmt(plan.turnBy)}</p>
    </div>
  );
}

export function RopeToggle({ packed, setPacked }: { packed: boolean; setPacked: (v: boolean) => void }) {
  return (
    <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full border-2 border-current py-2 pr-6 pl-4 text-[16px] font-bold transition-colors duration-200 hover:bg-current/5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-current min-[100rem]:text-[18px]">
      <input type="checkbox" checked={packed} onChange={(e) => setPacked(e.target.checked)} className="sr-only" />
      <Tick on={packed} tone={C.glow} />{packed ? "Rope packed" : "Pack the rope"}
    </label>
  );
}

/** A small paper tag on the rope photo once it's packed. */
export function Packed({ on }: { on: boolean }) {
  return <span aria-hidden="true" className={`absolute bottom-5 left-5 rounded-full bg-[#F2EEE6] px-4 py-1.5 text-[15px] font-bold text-[#14213D] transition-[opacity,translate] duration-300 ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`} style={{ transitionTimingFunction: ease }}>Packed</span>;
}

export function FaqList() {
  return (
    <div className="border-t border-current/30">
      {FAQ.map(([q, a]) => (
        <details key={q} className="group border-b border-current/20">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[18px] font-bold min-[100rem]:text-[21px]">
            {q}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 2v12M2 8h12" /></svg>
          </summary>
          <p className={`max-w-[62ch] pb-5 ${BODY}`}>{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Email sign-up; the alpenglow button is the page's one loud colour. */
export function StartForm({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <SignUp
      formClass={`max-w-[620px] ${className}`}
      inputClass={`min-h-14 rounded-full px-5 text-[17px] text-[#14213D] outline-none ${dark ? "bg-[#F2EEE6] focus-visible:ring-4 focus-visible:ring-[#EE5A2C]/50" : "border-2 border-[#14213D] bg-white focus-visible:ring-4 focus-visible:ring-[#14213D]/20"}`}
      buttonClass={`min-h-14 rounded-full bg-[#EE5A2C] px-7 text-[16px] font-bold text-[#14213D] transition-colors duration-200 ${dark ? "hover:bg-[#F2EEE6]" : "hover:bg-[#14213D] hover:text-[#F2EEE6]"}`}
      doneClass="text-[18px] font-semibold"
    />
  );
}
