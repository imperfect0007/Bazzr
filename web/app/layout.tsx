import type { Metadata } from "next";
import "./globals.css";
import { fontDm, fontSyne, fontFraunces, fontJakarta } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "BAZZR — Mysore fashion discovery",
  description:
    "Discover boutiques, offers, and visit intent across Mysore's fashion scene.",
};

import { Providers } from "@/components/providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fontDm.variable} ${fontSyne.variable} ${fontFraunces.variable} ${fontJakarta.variable} ${fontDm.className} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
