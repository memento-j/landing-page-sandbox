import { display } from "./fonts";
import { PunchMark } from "./Logo";
import { TodayLine } from "./TodayLine";

// The last word before the footer: the punched K again (the page opens and
// closes on the ticket punch) and today's status, live from the café clock.
export function SignOff() {
  return (
    <section data-m="signoff" data-m-reveal="" aria-labelledby="signoff-title" className="flex items-center gap-6 border-t border-[#B5B1A8] px-5 py-16 md:gap-10 md:px-10 md:py-24">
      <PunchMark className="h-auto w-20 shrink-0 md:w-32" />
      <div>
        <h2 id="signoff-title" className={`${display.className} text-[36px] font-bold leading-[0.95] tracking-[-0.025em] md:text-[64px]`}>
          See you at the bench.
        </h2>
        <TodayLine className="mt-3 text-[16px] leading-[1.5] md:text-[18px]" />
      </div>
    </section>
  );
}
