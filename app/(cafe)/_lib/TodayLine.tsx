"use client";

import { cafeStatus, useCafeMinute } from "./cafeClock";

// Open/closed right now, on the café's clock (not the visitor's), updating
// on its own at opening and closing time.
export function TodayLine({ className = "", ...rest }: { className?: string; "data-m"?: string }) {
  const minute = useCafeMinute();
  if (minute === null) return null;
  const { headline, detail } = cafeStatus(minute);
  return (
    <p className={className} {...rest}>
      <span className="font-semibold">{headline}</span>
      {detail && (
        <>
          <br />
          {detail}
        </>
      )}
    </p>
  );
}
