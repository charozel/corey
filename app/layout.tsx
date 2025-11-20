// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import IntroWrapper from "./components/IntroWrapper";
import LenisScroll from "./components/LenisScroll";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
export const metadata: Metadata = {
  title: "Corey Mandell",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#181717] text-[#fcfcfc]">
        <IntroWrapper>
          <LenisScroll> <Navbar />
        {children}
        <Footer /></LenisScroll>
        </IntroWrapper>
      </body>
    </html>
  );
}
