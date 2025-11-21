import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";

import IntroWrapper from "./components/IntroWrapper";
import LenisScroll from "./components/LenisScroll";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Gambarino font
const gambarino = localFont({
  src: "../public/fonts/Gambarino.woff2",
  variable: "--font-gambarino",
  weight: "400",
  display: "swap",
});

// Helvetica font
const helvetica = localFont({
  src: "../public/fonts/Helvetica.woff",
  variable: "--font-helvetica",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Corey Mandell",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gambarino.variable} ${helvetica.variable}`}>
      <body className="antialiased min-h-screen bg-[#181717] text-[#fcfcfc] font-[var(--font-helvetica)]">
        <IntroWrapper>
          <LenisScroll>
            <Navbar />
            {children}
            <Footer />
          </LenisScroll>
        </IntroWrapper>
      </body>
    </html>
  );
}
