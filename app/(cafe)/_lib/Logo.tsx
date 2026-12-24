import { display } from "./fonts";

// Ticket-punch K: the holes a tram conductor's punch leaves, on a cardamom
// square. The building sold tram tickets until 1974.
const K = ["X...X", "X..X.", "X.X..", "XX...", "X.X..", "X..X.", "X...X"];

export function PunchMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 98 106" aria-hidden="true" focusable="false" className={className}>
      <rect width="98" height="106" fill="#5F6E45" />
      <g fill="#D8D5CE">
        {K.flatMap((row, r) =>
          [...row].map((ch, c) =>
            ch === "X" ? <circle key={`${r}-${c}`} data-m="dot" style={{ "--i": r * 5 + c } as React.CSSProperties} cx={20 + c * 13.5} cy={12 + r * 13.5} r="5.2" /> : null,
          ),
        )}
      </g>
    </svg>
  );
}

/** Mark plus the name, set as live text so it stays readable and selectable. */
export function Logo({ size = "md" }: { size?: "md" | "sm" }) {
  const mark = size === "md" ? "h-9 w-auto" : "h-7 w-auto";
  const word = size === "md" ? "text-[24px]" : "text-[19px]";
  return (
    <span className="inline-flex items-center gap-2.5">
      <PunchMark className={mark} />
      <span className={`${display.className} ${word} font-bold leading-none tracking-[-0.02em]`}>Kestle</span>
    </span>
  );
}
