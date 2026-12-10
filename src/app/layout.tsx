import type { Metadata, Viewport } from "next";
import { Cairo, Inter, Playfair_Display, Syne, Tajawal } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdulwahab Mahmoud | Video Editor & AI Video Ads Specialist",
  description:
    "Portfolio of Abdulwahab Mahmoud (عبد الوهاب محمود) — Video Editor, AI Video Advertising Specialist & Graphic Designer crafting high-retention YouTube videos, 9:16 Reels, and commercial AI product ads for Egypt & Gulf brands.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="editorial-cinema"
      className={`${syne.variable} ${playfair.variable} ${inter.variable} ${cairo.variable} ${tajawal.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#DC2626] selection:text-white">
        <PortfolioProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </PortfolioProvider>
      </body>
    </html>
  );
}
