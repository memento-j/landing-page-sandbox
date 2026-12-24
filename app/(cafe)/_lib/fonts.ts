import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

// Bricolage Grotesque's uneven, ink-trapped shapes recall hand-painted
// shop-window lettering, fitting a café you first see through its window.
export const display = Bricolage_Grotesque({ subsets: ["latin"] });

// Hanken Grotesk is a plain, open sans that stays out of Bricolage's way.
export const body = Hanken_Grotesk({ subsets: ["latin"] });
