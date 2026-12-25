import type { Metadata } from "next";
import "../globals.css";
import { MockSwitcher } from "./_mocks/MockSwitcher";

// Temporary: five SaaS concept mockups to choose from.
export const metadata: Metadata = { title: "SaaS concepts", robots: { index: false, follow: false } };

export default function SaasLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <MockSwitcher />
      </body>
    </html>
  );
}
