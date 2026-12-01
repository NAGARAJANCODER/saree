import type { Metadata, Viewport } from "next";
import { Anton, Cinzel, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-cinzel", display: "swap" });

export const metadata: Metadata = {
  title: "NOOLAM · Kanchipuram Silk",
  description: "Handwoven Kanjivaram silk sarees in heritage colours, bordered in real zari and finished by hand.",
};

export const viewport: Viewport = { themeColor: "#5a0f1c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable} ${cinzel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
