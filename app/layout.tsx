import type { Metadata, Viewport } from "next";
import { OG_IMAGE, SITE_URL } from "@/lib/site";
import { Amiri, Instrument_Sans, Newsreader } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Motion } from "@/components/Effects";
import { themeScript } from "@/components/ThemeToggle";
import "./globals.css";

const description = "The Muslim Student Association at De Anza College in Cupertino. Jumu'ah every Friday, halaqas, iftars and socials. Run by students, open to everyone.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "De Anza MSA · Muslim Student Association", template: "%s · De Anza MSA" },
  description,
  applicationName: "De Anza MSA",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "De Anza MSA", locale: "en_US", title: "De Anza MSA", description, url: "/", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: "De Anza MSA", description, images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1530" },
  ],
};

// Self-hosted at build time: no render-blocking request to Google on page load.
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal"], variable: "--font-newsreader", display: "swap" });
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
