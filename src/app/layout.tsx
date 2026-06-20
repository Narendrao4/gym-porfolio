import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { siteConfig } from "@/lib/data";

import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Gyms, Workouts and Sports`,
    template: `%s | ${siteConfig.name}`
  },
  description:
    "A production-ready fitness pass website for gyms, group workouts, sports, home fitness, coaching, and simple booking.",
  metadataBase: new URL("https://gym-website.vercel.app"),
  openGraph: {
    title: `${siteConfig.name} | Gyms, Workouts and Sports`,
    description:
      "Book gyms, group workouts, sports, and home fitness from one simple fitness pass website.",
    url: "https://gym-website.vercel.app",
    siteName: siteConfig.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Athletes training in a dark modern gym"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Gyms, Workouts and Sports`,
    description: "Book gyms, group workouts, sports, and home fitness with Pulse.fit."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} font-sans`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
