import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Tangerine } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const titre = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-titre",
});
const texte = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-texte",
});
const signature = Tangerine({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-signature",
});

export const metadata: Metadata = {
  title: "Essenti’Elle – Soins & bien-être",
  description:
    "Massage anti-cellulite, Kobido et drainage lymphatique. Réservez votre soin en ligne.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${titre.variable} ${texte.variable} ${signature.variable}`}
    >
      <body>{children}
      <WhatsAppButton/>
      </body>
    </html>
  );
}
