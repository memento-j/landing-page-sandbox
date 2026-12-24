import { display } from "./fonts";
import { cafe } from "./content";

// Hand-drawn locator map, 5:4. One muted family (paper streets, concrete
// blocks) with the café in cardamom. Square corners and flat fills to match
// the page. The streets are invented; nothing here is a real place.

const paper = "#F4F2EC";
const block = "#C4BCAE";
const ink = "#22211F";
const cardamom = "#5F6E45";

export function CafeMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 320"
      role="img"
      aria-labelledby="map-title map-desc"
      className={`block h-auto w-full border border-[#B5B1A8] ${className}`}
    >
      <title id="map-title">{`Map of ${cafe.street}`}</title>
      <desc id="map-desc">
        {`Kestle is on the corner of ${cafe.street} and ${cafe.crossStreet}, next to the clinic. The ${cafe.street} bus stop for routes 14 and 22 is right across the road, by the zebra crossing.`}
      </desc>

      {/* Streets are the paper showing through. */}
      <rect width="400" height="320" fill={paper} />

      {/* Blocks */}
      <rect x="0" y="0" width="240" height="140" fill={block} />
      <rect x="296" y="0" width="104" height="140" fill={block} />
      <rect x="0" y="206" width="240" height="114" fill={block} />
      <rect x="296" y="206" width="104" height="114" fill={block} />

      {/* Shop fronts along the north side, so the café reads as one unit of a row */}
      <g stroke={paper} strokeWidth="2">
        <line x1="44" y1="92" x2="44" y2="140" />
        <line x1="110" y1="92" x2="110" y2="140" />
        <line x1="0" y1="92" x2="180" y2="92" />
      </g>

      {/* The café, on the corner */}
      <rect x="180" y="92" width="60" height="48" fill={cardamom} />
      <text x="210" y="121" textAnchor="middle" fill={paper} fontSize="16" fontWeight="700" className={display.className}>
        Kestle
      </text>
      <text x="145" y="121" textAnchor="middle" fill={ink} fontSize="14">
        Clinic
      </text>

      {/* Zebra crossing over Fennick Row, from the café door to the stop */}
      <g fill={block}>
        {[154, 162, 170, 178, 186].map((y) => (
          <rect key={y} x="194" y={y} width="40" height="5" />
        ))}
      </g>

      {/* Bus stop: a flag pole and sign on the south pavement */}
      <rect x="227" y="214" width="2.5" height="30" fill={ink} />
      <rect x="220" y="210" width="16" height="11" fill={ink} />
      <text x="212" y="234" textAnchor="end" fill={ink} fontSize="15" fontWeight="600">
        Bus stop
      </text>
      <text x="212" y="253" textAnchor="end" fill={ink} fontSize="15">
        Routes 14 and 22
      </text>

      {/* Street names */}
      <text x="20" y="178" fill={ink} fontSize="16" fontWeight="600" letterSpacing="0.02em">
        {cafe.street}
      </text>
      <text x="0" y="0" transform="translate(272 70) rotate(-90)" textAnchor="middle" fill={ink} fontSize="14" fontWeight="600">
        {cafe.crossStreet}
      </text>
    </svg>
  );
}
