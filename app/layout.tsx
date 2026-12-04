import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Motion } from "@/components/Effects";
import { themeScript } from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "De Anza MSA", template: "%s · De Anza MSA" },
  description: "The Muslim Student Association at De Anza College in Cupertino. Faith, community and service, open to every student.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Newsreader:opsz,wght@6..72,400..600&family=Instrument+Sans:wght@400;500;600&display=swap"
        />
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
