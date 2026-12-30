import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import { PREVIEW_IMAGE } from "@/lib/preview-image";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.uselandbridge.com"),
  title: "Landbridge — Turn Your Property Into Possibility",
  description:
    "Landbridge unlocks the value of your property by matching you with qualified buyers and managing the process every step of the way — no fees, no hassle.",
  openGraph: {
    title: "Landbridge — Turn Your Property Into Possibility",
    description:
      "Sell your property on your terms. No commissions, no closing costs, no hassle. Get a competitive cash offer within 48 hours.",
    url: "https://www.uselandbridge.com",
    siteName: "Landbridge",
    type: "website",
    images: [PREVIEW_IMAGE],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
