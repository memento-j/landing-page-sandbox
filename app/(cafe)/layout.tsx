import type { Metadata, Viewport } from "next";
import { body } from "./_lib/fonts";
import { SmoothScroll } from "./_lib/SmoothScroll";
import "../globals.css";

export const metadata: Metadata = {
  title: "Kestle · Coffee on Fennick Row",
  description:
    "Neighborhood café in the old tram ticket office on Fennick Row. Opens 6:30.",
};

// Light-only design: tell browsers not to apply dark-mode colors.
export const viewport: Viewport = {
  themeColor: "#D8D5CE",
  colorScheme: "light",
};

// Palette, taken from the room: poured concrete #D8D5CE, oiled-oak ink
// #22211F, cardamom #5F6E45 (surfaces only), depot-bus blue #2457C5
// (actions only), paper #F4F2EC.
export default function CafeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <body
        className={`${body.className} bg-[#D8D5CE] text-[17px] leading-[1.65] text-[#22211F]`}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
