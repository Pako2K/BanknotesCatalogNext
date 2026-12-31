import type { Metadata } from "next";

import { Suspense } from "react";

import { Inter, Source_Serif_4 } from "next/font/google";

import { BottomNav } from "@/components/home-page/bottom-nav";
import { SiteHeader } from "@/components/site-header/site-header";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-ui" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  icons: {
    icon: "/favicon_64x64.png",
  },
  title: {
    default: "WORLD BANKNOTES CATALOG",
    template: "%s | WORLD BANKNOTES CATALOG",
  },
  description:
    "Browse and organize banknotes by country, currency, denomination, and issue year.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body>
        {/* The placeholder keeps the header's space, so the page doesn't jump. */}
        <Suspense fallback={<div style={{ height: "var(--header-height)" }} />}>
          <SiteHeader />
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <BottomNav />
        </Suspense>
      </body>
    </html>
  );
}
