import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import { site } from "@/data/site";
import "./globals.css";

// The site font. Downloaded at build time and self-hosted — no extra setup.
const font = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Lamont Digital — Websites, Apps & AI for Growing Businesses",
    template: "%s | Lamont Digital",
  },
  description:
    "Lamont Digital is a design-led digital agency building websites, web and mobile apps, AI integrations and marketing for businesses ready to grow.",
  openGraph: {
    type: "website",
    siteName: "Lamont Digital",
    url: site.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#080A0D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable} suppressHydrationWarning>
      <head>
        {/* Lets the CSS know JavaScript is on, so scroll-reveal animations only
            hide content when they can also show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <RevealOnScroll />
      </body>
    </html>
  );
}
