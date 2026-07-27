import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Grain } from "@/components/Grain";
import { CustomCursor } from "@/components/CustomCursor";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  // Resolves to the Vercel production URL automatically; override with NEXT_PUBLIC_SITE_URL
  // once you have a custom domain.
  metadataBase: new URL(siteUrl),
  title: "Yohanes Vito · Web3 & Mobile Software Engineer",
  description:
    "Portfolio of Yohanes Vito. Building across web, mobile, and on-chain.",
  keywords: [
    "software engineer",
    "portfolio",
    "web3",
    "solidity",
    "smart contracts",
    "mobile developer",
    "swiftui",
    "flutter",
    "next.js",
  ],
  openGraph: {
    title: "Yohanes Vito · Web3 & Mobile Software Engineer",
    description:
      "Building across web, mobile, and on-chain.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yohanes Vito · Web3 & Mobile Software Engineer",
    description:
      "Building across web, mobile, and on-chain.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <Grain />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
        <Script
          data-goatcounter="https://yohanesvito.goatcounter.com/count"
          src="https://gc.zgo.at/count.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
