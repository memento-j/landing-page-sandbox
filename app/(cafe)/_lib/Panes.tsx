import type { CSSProperties } from "react";

// Six wall-coloured panes laid over a photo or the hero film. Hidden unless
// the "opening" motion is switched on; then they lift away like blinds going
// up at opening time, in a diagonal stagger (top-left first).
export function Panes() {
  return (
    <div aria-hidden="true" data-m="panes" className="hidden">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <i key={i} style={{ "--d": (i % 3) + Math.floor(i / 3) } as CSSProperties} />
      ))}
    </div>
  );
}
