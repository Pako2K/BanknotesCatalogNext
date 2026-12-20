import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";

import "./globals.css";

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.ico",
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
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
