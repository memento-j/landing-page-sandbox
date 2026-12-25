import { MOCKS } from "../_mocks/routes";

// Temporary picker for the SaaS concepts.
export default function Page() {
  const groups = [["interactive", "Built around an interaction"], ["video", "Built around a hero video (placeholders for Higgsfield)"]] as const;
  return (
    <main className="mx-auto min-h-svh max-w-[960px] bg-white px-5 py-14 font-sans text-[#111] md:px-10 md:py-20">
      <h1 className="text-[40px] leading-[1] font-bold tracking-[-0.03em] md:text-[56px]">Six SaaS concepts</h1>
      <p className="mt-4 max-w-[60ch] text-[17px] text-[#444]">Full landing-page drafts. Image and video spots are labelled placeholders, to be made together later.</p>
      {groups.map(([g, title]) => (
        <section key={g} className="mt-12">
          <h2 className="text-[19px] font-bold">{title}</h2>
          <ol className="mt-3 border-t border-[#111]">
            {MOCKS.map((m, i) => m.group !== g ? null : (
              <li key={m.href} className="border-b border-[#ccc]">
                <a href={m.href} className="grid grid-cols-[2rem_1fr] gap-x-4 gap-y-1 py-5 hover:bg-[#f4f4f4] md:grid-cols-[2rem_12rem_1fr] md:items-baseline">
                  <span className="text-[15px] text-[#666] tabular-nums">{i + 1}</span>
                  <span className="text-[24px] font-bold tracking-[-0.02em]">{m.name}</span>
                  <span className="text-[16px] text-[#444] max-md:col-start-2">{m.line}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  );
}
