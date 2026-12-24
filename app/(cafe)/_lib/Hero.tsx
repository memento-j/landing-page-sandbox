import { display } from "./fonts";
import { HeroVideo } from "./HeroVideo";
import { Photo } from "./Photo";
import { Logo } from "./Logo";
import { TodayLine } from "./TodayLine";
import { Panes } from "./Panes";
import { button } from "./ui";
import { cafe, nav, OWNER_NAME, PORTFOLIO_URL } from "./content";

/** Site header: logo and nav. Sits over the hero (absolute, top of page) but
 *  comes before <main> in the DOM, so it is the first thing keyboard and
 *  screen-reader users reach (before the hero's Pause video button). */
export function SiteHeader() {
  return (
    <header data-m="site-header" className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 text-[#22211F] md:px-10">
      <a href="#top" aria-label="Kestle, back to top" className="-my-1 inline-block py-1">
        <Logo />
      </a>
      <nav aria-label="Main" className="flex gap-6 md:gap-8">
        {nav.map((n, i) => (
          <a key={n.href} href={n.href} className={`-my-2.5 py-2.5 underline-offset-4 hover:underline ${i < nav.length - 1 ? "hidden md:inline-block" : "inline-block"}`}>
            {i === nav.length - 1 ? <><span className="md:hidden">Hours</span><span className="hidden md:inline">{n.label}</span></> : n.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

// Shared hero for every layout. Full-bleed loop of pale, sunlit footage that
// blends into the concrete page; dark type sits on the plain bottom-left.
export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] text-[#22211F]">
      {/* Phones: a still food shot instead of the video (lighter on phones). */}
      <div data-m="hero-media" className="absolute inset-0 overflow-hidden md:hidden">
        <Photo
          name="kestle-hero-mobile"
          widths={[600, 860]}
          size={[860, 1530]}
          sizes="100vw"
          alt=""
          priority
          phoneOnly
          className="absolute inset-0 h-full! object-cover object-[56%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgb(216 213 206 / 0.9) 0%, rgb(216 213 206 / 0.78) 32%, rgb(216 213 206 / 0) 55%), linear-gradient(to bottom, rgb(216 213 206 / 0.9) 0, rgb(216 213 206 / 0.82) 64px, rgb(216 213 206 / 0) 150px)",
          }}
        />
        <Panes />
      </div>
      {/* Desktop: Higgsfield loop of the window bench (poster = first frame). */}
      <div data-m="hero-media" className="absolute inset-0 hidden overflow-hidden bg-[#D8D5CE] md:block">
        <HeroVideo />
        {/* Concrete-colored wash behind the headline and the header. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 0% 100%, rgb(216 213 206 / 0.92) 0%, rgb(216 213 206 / 0.8) 55%, rgb(216 213 206 / 0) 100%), linear-gradient(to bottom, rgb(216 213 206 / 0.82) 0, rgb(216 213 206 / 0.55) 70px, rgb(216 213 206 / 0) 150px)",
          }}
        />
        {/* Tablet crops the frame so the bench legs fall behind the copy. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 xl:hidden"
          style={{ background: "linear-gradient(to top, rgb(216 213 206 / 0.88) 0%, rgb(216 213 206 / 0.8) 30%, rgb(216 213 206 / 0) 50%)" }}
        />
        <Panes />
      </div>
      {/* Wide screens: the plain wall on the left carries today's hours. */}
      <TodayLine data-m="hero-today" className="absolute left-10 top-[112px] hidden text-[16px] leading-[1.5] xl:block" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-10 md:px-10 md:pb-14">
        <h1 data-m="hero-title" className={`${display.className} text-[72px] font-bold leading-[0.88] tracking-[-0.035em] md:text-[128px]`}>Kestle</h1>
        <p data-m="hero-sub" className="mt-4 max-w-[30ch] text-[18px]">Coffee at the window bench from 6:30, in the old tram ticket office on {cafe.street}.</p>
        <TodayLine data-m="hero-today" className="mt-3 text-[16px] leading-[1.5] xl:hidden" />
        <div data-m="hero-cta" className="mt-7"><a href="#visit" className={button}>See hours and map</a></div>
      </div>
    </section>
  );
}

export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer className={`flex flex-col gap-4 px-5 py-8 text-[14px] md:flex-row md:items-center md:justify-between md:px-10 ${className}`}>
      <span className="inline-flex items-center gap-3">
        <Logo size="sm" />
        <span>{cafe.street}, {cafe.area}</span>
      </span>
      <a href={PORTFOLIO_URL} className="-my-3 inline-block py-3 underline underline-offset-4">Concept project by {OWNER_NAME}</a>
    </footer>
  );
}
