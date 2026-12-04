import type { Metadata } from "next";
import { Amiri, Instrument_Sans, Newsreader } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Motion } from "@/components/Effects";
import { themeScript } from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "De Anza MSA", template: "%s · De Anza MSA" },
  description: "The Muslim Student Association at De Anza College in Cupertino. Faith, community and service, open to every student.",
};

// Self-hosted at build time: no render-blocking request to Google on page load.
const newsreader = Newsreader({ subsets: ["latin"], axes: ["opsz"], style: ["normal"], variable: "--font-newsreader", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", display: "swap", preload: false });

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${instrument.variable} ${amiri.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div id="top" />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
