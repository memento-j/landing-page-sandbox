/* eslint-disable @next/next/no-html-link-for-pages -- every demo has its own root layout, so links between them are full loads */
import { Archivo } from "next/font/google";
import { GITHUB_URL, LINKEDIN_URL, OWNER, PORTFOLIO_URL, items, src, srcSet } from "./data";
import { LiveStage } from "./LiveStage";
import { THEME as theme } from "./theme";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

const outLink = "underline decoration-1 underline-offset-[6px] hover:decoration-2";
const wide = "font-extrabold [font-stretch:125%]";
const LINKS = [
  { href: PORTFOLIO_URL, label: "Portfolio" },
  { href: LINKEDIN_URL, label: "LinkedIn" },
  { href: GITHUB_URL, label: "GitHub" },
];
const CLOSE = "Want one for your business? Find me on LinkedIn, or see the rest of my work on my portfolio.";
const footnote = `© 2026 ${OWNER}. Every business here is made up.`;

function Links({ className = "", itemClass = "" }: { className?: string; itemClass?: string }) {
  return (
    <ul className={className}>
      {LINKS.map((l) => <li key={l.label}><a href={l.href} className={`${outLink} ${itemClass}`}>{l.label}</a></li>)}
    </ul>
  );
}

// The demos index. From 1280px a fixed left rail holds the intro, the list of
// demos and the links, so the whole pitch and a live demo share one screen.
// Below that it stacks; the demo list shows at the top once there are two or
// more demos (with one, it would only point at the demo right under it).
export function DemosPage() {
  const vars = {
    "--bg": theme.bg, "--fg": theme.fg, "--muted": theme.muted, "--soft": theme.soft, "--line": theme.line, "--hover": theme.hover,
    "--btn-bg": theme.btnBg, "--btn-fg": theme.btnFg, "--btn-hover": theme.btnHover, "--shadow": theme.shadow, "--shadow-soft": theme.shadowSoft,
  } as React.CSSProperties;
  const many = items.length > 1;
  return (
    <div style={vars} className={`${archivo.className} min-h-svh bg-[var(--bg)] text-[17px] leading-[1.55] text-[var(--fg)] selection:bg-[var(--fg)] selection:text-[var(--bg)]`}>
      <style>{`html,body{background:${theme.bg}}`}</style>
      <div className="xl:grid xl:grid-cols-[minmax(340px,27%)_1fr]">
        <aside className="flex flex-col gap-10 border-[var(--line)] px-5 pt-5 pb-12 md:px-10 xl:sticky xl:top-0 xl:h-svh xl:justify-between xl:gap-8 xl:overflow-y-auto xl:border-r xl:px-8 xl:py-8 2xl:px-10">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <a href="/" className="text-[16px] font-bold [font-stretch:115%]">{OWNER} <span className="font-normal text-[var(--muted)]">/ Demos</span></a>
              <nav aria-label="Elsewhere" className="xl:hidden"><Links className="flex gap-5 text-[15px] md:gap-7" /></nav>
            </div>
            <h1 className={`mt-10 max-w-[14ch] text-[44px] leading-[0.95] tracking-[-0.03em] text-balance md:mt-14 md:text-[64px] xl:mt-16 xl:text-[42px] 2xl:text-[48px] ${wide}`}>
              Landing pages for made&#8209;up businesses.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.5] text-[var(--soft)] md:text-[19px] xl:max-w-[40ch] xl:text-[17px]">
              Every one is a working site I designed and built end to end. Don&apos;t take a screenshot&apos;s word for it: the one <span className="xl:hidden">below</span><span className="max-xl:hidden">on the right</span> is running live.
            </p>
          </div>

          <nav aria-label="Demos" className={many ? "" : "max-xl:hidden"}>
            <ul className="-mx-3 border-t border-[var(--line)] xl:-mx-4">
              {items.map((i) => (
                <li key={i.slug} className="border-b border-[var(--line)]">
                  <a href={`#${i.slug}`} className="flex items-baseline gap-4 px-3 py-3 transition-colors duration-150 hover:bg-[var(--hover)] xl:px-4 max-xl:py-4">
                    <span className="text-[19px] font-bold [font-stretch:115%] max-xl:text-[22px]">{i.name}</span>
                    <span className="flex-1 text-[15px] text-[var(--muted)] xl:text-right max-xl:text-[16px] max-xl:text-[var(--soft)]">{i.kind}</span>
                    <span className={`${outLink} text-[15px] font-semibold whitespace-nowrap xl:hidden`}>See it live</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="close-rail" className="max-xl:hidden">
            <h2 id="close-rail" className={`text-[24px] leading-[1] tracking-[-0.02em] ${wide}`}>Thanks for looking.</h2>
            <p className="mt-2 text-[15px] leading-[1.5] text-[var(--soft)]">{CLOSE}</p>
            <Links className="mt-4 flex gap-6 text-[16px] font-bold [font-stretch:112%]" />
            <p className="mt-5 text-[14px] text-[var(--muted)]">{footnote}</p>
          </section>
        </aside>

        <main className="min-w-0 px-5 md:px-10 xl:px-8 xl:pt-8 2xl:px-10">
          {items.map((i) => (
            <div key={i.slug} id={i.slug} className="scroll-mt-8">
              <LiveStage item={i} src={src(i)} srcSet={srcSet(i)} stageClassName="h-[560px] md:h-[600px] xl:h-[calc(100svh-260px)] xl:min-h-[520px]" className="pb-20 md:pb-24 xl:pb-8" />
            </div>
          ))}
          <section aria-labelledby="close" className="border-t border-[var(--line)] py-16 md:py-20 xl:hidden">
            <h2 id="close" className={`text-[40px] leading-[0.95] tracking-[-0.03em] md:text-[56px] ${wide}`}>Thanks for looking.</h2>
            <p className="mt-4 max-w-[48ch] text-[19px] text-[var(--soft)]">{CLOSE}</p>
            <Links className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[19px] font-bold [font-stretch:112%]" itemClass="inline-block py-2" />
            <p className="mt-12 text-[14px] text-[var(--muted)]">{footnote}</p>
          </section>
        </main>
      </div>
    </div>
  );
}
