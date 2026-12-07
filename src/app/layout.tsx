import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Footer, Nav, SmoothScroll } from "@/components/chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://urbumich.com"),
  title: { default: "URB Consulting | University of Michigan", template: "%s | URB Consulting" },
  description:
    "The fastest-growing tech consulting club at the University of Michigan. Pro-bono client projects, professional development, and community.",
  openGraph: {
    title: "URB Consulting | University of Michigan",
    description: "Consulting for what's next. Pro-bono client projects, professional development, and community.",
    url: "https://urbumich.com/",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-maize focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
