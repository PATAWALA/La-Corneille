import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const title = "La Corneille | sécurité alimentaire | Brabant Wallon, Belgium";
const description =
  "Comment nous nourrirons-nous sans agriculteur.ices? La Corneille ASBL, projet de maraîchage collectif à Louvain-la-Neuve (Brabant wallon).";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "fr_BE",
    type: "website",
    siteName: "La Corneille ASBL",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf7f0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
