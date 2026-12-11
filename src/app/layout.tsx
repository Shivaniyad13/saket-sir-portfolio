import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

export const metadata: Metadata = {
  title: "Saket Mani Trivedi — President, Khushi Centre for Rehabilitation & Research",
  description:
    "Portfolio of Saket Mani Trivedi — non-profit leadership, rehabilitation and research, renewable energy, public policy and nation-building through Mission Bharat.",
  keywords: [
    "Saket Mani Trivedi",
    "Khushi Centre for Rehabilitation and Research",
    "Mission Bharat",
    "GRS India Group",
    "NITI Aayog",
    "Atal Innovation Mission",
    "non-profit leadership",
    "public policy",
  ],
  authors: [{ name: "Saket Mani Trivedi" }],
  openGraph: {
    title: "Saket Mani Trivedi — Portfolio",
    description:
      "Non-profit leadership, rehabilitation and research, renewable energy and nation-building.",
    type: "profile",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased">
        <div className="bg-ambient" aria-hidden="true" />
        <div className="bg-grid" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-amber-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
