import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = localFont({
  src: "./fonts/LeagueSpartan-VariableFont_wght.ttf",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Kinsmen Redi Mix | Mobile Ready-Mix Concrete in Alberta",
  description:
    "Kinsmen Redi Mix Ltd. is a mobile ready-mix concrete supplier serving Calgary and communities across Alberta, with Churchill, Manitoba as a future development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
