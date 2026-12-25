import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Trailhead · Bookings, waivers and day plans for mountain guides",
  description:
    "Trailhead handles bookings, waivers, kit lists and the day plan for mountain guides.",
  icons: { icon: "/media/trailhead/mark.svg" },
};

// Light-only design: tell browsers not to apply dark-mode colors.
export const viewport: Viewport = {
  themeColor: "#F2EEE6",
  colorScheme: "light",
};

// Brand system (wordmark, mark, colour, type) lives in _lib/brand.tsx. The hero
// is _lib/Hero.tsx; the page below it is _lib/designs/Daylight.tsx.
export default function TrailheadLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F2EEE6]">
        {children}
      </body>
    </html>
  );
}
