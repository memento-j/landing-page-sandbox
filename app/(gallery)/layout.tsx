import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Demos · Julian",
  description: "Concept landing pages for made-up businesses, designed and built end to end by Julian.",
};

export const viewport: Viewport = {
  themeColor: "#E8E8E3",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
