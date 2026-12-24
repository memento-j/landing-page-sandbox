/* eslint-disable @next/next/no-html-link-for-pages -- every demo has its own root layout, so links between them are full loads */
import { Archivo } from "next/font/google";
import { GITHUB_URL, LINKEDIN_URL, OWNER, PORTFOLIO_URL, items, src, srcSet } from "./data";
import { LiveStage } from "./LiveStage";
import { THEME as theme } from "./theme";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

const outLink = "underline decoration-1 underline-offset-[6px] hover:decoration-2";

// The demos index: each demo running live in a frame you can resize.
export function DemosPage() {
  const vars = {
    "--bg": theme.bg, "--fg": theme.fg, "--muted": theme.muted, "--soft": theme.soft, "--line": theme.line, "--hover": theme.hover,
    "--btn-bg": theme.btnBg, "--btn-fg": theme.btnFg, "--btn-hover": theme.btnHover, "--shadow": theme.shadow, "--shadow-soft": theme.shadowSoft,
  } as React.CSSProperties;
  return (
    <div style={vars} className={`${archivo.className} min-h-svh bg-[var(--bg)] text-[17px] leading-[1.55] text-[var(--fg)] selection:bg-[var(--fg)] selection:text-[var(--bg)]`}>
      <style>{`html,body{background:${theme.bg}}`}</style>
      <header className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-10">
        <a href="/" className="text-[16px] font-bold [font-stretch:115%]">
          {OWNER} <span className="font-normal text-[var(--muted)]">/ Demos</span>
        </a>
        <nav aria-label="Elsewhere">
          <ul className="flex gap-5 text-[15px] md:gap-7">
            <li><a href={PORTFOLIO_URL} className={outLink}>Portfolio</a></li>
            <li><a href={LINKEDIN_URL} className={outLink}>LinkedIn</a></li>
            <li><a href={GITHUB_URL} className={outLink}>GitHub</a></li>
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pt-8 pb-10 md:pt-10 md:pb-12">
          <h1 className="max-w-[14ch] text-[44px] leading-[0.94] font-extrabold tracking-[-0.03em] text-balance [font-stretch:125%] md:max-w-none md:text-[76px] xl:text-[96px]">
            Landing pages for made&#8209;up businesses.
          </h1>
          <p className="mt-6 max-w-[54ch] text-[19px] leading-[1.5] text-[var(--soft)]">
            Every one is a working site I designed and built end to end. Don&apos;t take a screenshot&apos;s word for it: the one below is running live.
          </p>
        </div>

        {items.map((i) => (
          <LiveStage key={i.slug} item={i} src={src(i)} srcSet={srcSet(i)} />
        ))}
      </main>

      <section aria-labelledby="a-close" className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <h2 id="a-close" className="text-[44px] leading-[0.95] font-extrabold tracking-[-0.03em] [font-stretch:125%] md:text-[76px]">Thanks for looking.</h2>
          <p className="mt-5 max-w-[48ch] text-[19px] text-[var(--soft)]">Want one for your business? Find me on LinkedIn, or see the rest of my work on my portfolio.</p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[19px] font-bold [font-stretch:112%]">
            <li><a href={LINKEDIN_URL} className={`inline-block py-2 ${outLink}`}>LinkedIn</a></li>
            <li><a href={GITHUB_URL} className={`inline-block py-2 ${outLink}`}>GitHub</a></li>
            <li><a href={PORTFOLIO_URL} className={`inline-block py-2 ${outLink}`}>Portfolio</a></li>
          </ul>
        </div>
      </section>
      <footer className="mx-auto max-w-[1440px] px-5 pb-24 text-[15px] text-[var(--muted)] md:px-10">© 2026 {OWNER}. Every business here is made up.</footer>
    </div>
  );
}
