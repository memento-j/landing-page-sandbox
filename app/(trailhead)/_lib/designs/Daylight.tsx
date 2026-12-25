"use client";
import { useState } from "react";
import { ProfileChart, S } from "../brand";
import { COPY, Photo, usePace, useWaivers } from "../shared";
import { BODY, FaqList, Forms, H, HC, Kit, Pace, Packed, RopeToggle, Shell, StartForm, Trips, Turn } from "../quiet";

/*
 * Daylight (the page below the hero)
 * The page is a day on the hill. Each section's background runs into the
 * next, so scrolling down passes from morning paper through pale sky and a
 * warm afternoon to blue hour at the hut, then evening, which carries
 * straight on into the dark footer. Nothing moves; the light does the work.
 */
const IN = "mx-auto w-full max-w-[1240px] px-5 md:px-10 min-[100rem]:max-w-[1640px] min-[137.5rem]:max-w-[2080px]";
const SPLIT = `${IN} grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 min-[100rem]:py-36`;
const band = (from: string, to: string) => ({ background: `linear-gradient(to bottom, ${from}, ${to})` });

function Copy({ id, h, p, children }: { id: string; h: string; p?: string; children?: React.ReactNode }) {
  return (
    <div>
      <h2 id={id} className={H} style={HC}>{h}</h2>
      {p && <p className={`mt-5 max-w-[46ch] ${BODY}`}>{p}</p>}
      {children}
    </div>
  );
}

export function Daylight() {
  const plan = usePace();
  const w = useWaivers();
  const [hire, setHire] = useState(true);
  const [packed, setPacked] = useState(false);
  return (
    <Shell>
      <section aria-labelledby="v3-season" style={band("#F2EEE6", "#EFF0EC")}><div className={SPLIT}><Copy id="v3-season" h={S.season.h} p={S.season.p} /><Trips className="lg:mt-3" /></div></section>
      <section aria-labelledby="v3-forms" style={band("#EFF0EC", "#E9EFF1")}><div className={SPLIT}><Copy id="v3-forms" h={S.forms.h} p={S.forms.p} /><Forms w={w} /></div></section>
      <section aria-labelledby="v3-kit" style={band("#E9EFF1", "#EAEFEF")}><div className={SPLIT}><Copy id="v3-kit" h={S.kit.h} p={S.kit.p} /><Kit hire={hire} setHire={setHire} /></div></section>
      <section aria-labelledby="v3-plan" style={band("#EAEFEF", "#F3EDE3")}>
        <div className={`${IN} pt-20 md:pt-28 min-[100rem]:pt-36`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <Copy id="v3-plan" h={S.plan.h} />
            <div><p className={`max-w-[52ch] ${BODY}`}>{S.plan.p}</p><div className="mt-6"><Pace plan={plan} /></div></div>
          </div>
          <ProfileChart quiet plan={plan} className="mt-10 pb-20 md:pb-28" noteClass="min-[100rem]:text-[21px]" />
        </div>
      </section>
      <Photo name="guide" sizes="100vw" className="block h-[clamp(360px,62vh,860px)] w-full object-cover" />
      <section aria-labelledby="v3-guide" style={band("#F3EDE3", "#F5E7DB")}><div className={SPLIT}><Copy id="v3-guide" h={S.guide.h} p={S.guide.p} /><Turn plan={plan} className="self-end" /></div></section>
      <section aria-labelledby="v3-rope" style={band("#F5E7DB", "#F3DFD3")}>
        <div className={`${IN} grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28 min-[100rem]:py-36`}>
          <div className="relative"><Photo name="rope" sizes="(min-width:768px) 50vw, 100vw" className="aspect-[4/5] w-full rounded-[4px] object-cover" /><Packed on={packed} /></div>
          <Copy id="v3-rope" h={S.rope.h} p={S.rope.p}><div className="mt-8"><RopeToggle packed={packed} setPacked={setPacked} /></div></Copy>
        </div>
      </section>
      <section aria-labelledby="v3-price" style={band("#F3DFD3", "#E9D7D2")}><div className={SPLIT}><Copy id="v3-price" h={COPY.price} /><p className={`max-w-[52ch] lg:mt-3 ${BODY}`}>{COPY.priceBody}</p></div></section>
      {/* The whole hut photo, never cropped: full width, or as wide as fits in the
          viewport height on very wide screens, with the dusk carrying on either side. */}
      <div style={band("#E9D7D2", "#2B3655")}>
        <Photo name="hut" sizes="(min-aspect-ratio: 3/2) 150vh, 100vw" className="mx-auto block aspect-[3/2] w-full max-w-[calc((100svh-56px)*1.5)] object-cover" />
      </div>
      <section aria-labelledby="v3-faq" className="text-[#F2EEE6]" style={band("#2B3655", "#1F2A47")}><div className={SPLIT}><Copy id="v3-faq" h={S.faq} /><FaqList /></div></section>
      <section id="start" aria-labelledby="v3-start" className="text-[#F2EEE6]" style={band("#1F2A47", "#14213D")}>
        <div className={`${IN} pt-8 pb-24 md:pb-36`}>
          <Copy id="v3-start" h={COPY.close}><StartForm dark className="mt-8" /><p className={`mt-4 opacity-80 ${BODY}`}>{COPY.free}</p></Copy>
        </div>
      </section>
    </Shell>
  );
}
