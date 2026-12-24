import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Landing page demos",
  description: "Concept landing pages for made-up businesses.",
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#f4f4f1] text-[#1a1a1a]">{children}</body>
    </html>
  );
}
