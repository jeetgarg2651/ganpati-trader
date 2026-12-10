
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import { siteConfig } from "@/config/site";
import SiteShell from "@/components/layout/siteshell";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Ganpati Trader | Agricultural Commodity Supplier in Rajasthan",
    template: "%s | Ganpati Trader",
  },

  description:
    "Ganpati Trader is a trusted agricultural commodity trader based in Aklera, Jhalawar, Rajasthan. Bulk supplier of mustard, wheat, maize, soybean, coriander and chana across India.",

  applicationName: siteConfig.name,

  keywords: [
    "Ganpati Trader",
    "Agricultural Commodity Trader",
    "Agricultural Commodity Supplier",
    "Mustard Supplier",
    "Wheat Supplier",
    "Maize Supplier",
    "Soybean Supplier",
    "Coriander Supplier",
    "Chana Supplier",
    "Grain Trader Rajasthan",
    "Aklera Mandi",
    "Jhalawar Agriculture Trader",
    "Bulk Commodity Supplier India",
  ],

  authors: [
    {
      name: siteConfig.name,
    },
  ],

  creator: siteConfig.name,
  publisher: siteConfig.name,

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    title:
      "Ganpati Trader | Agricultural Commodity Supplier",

    description:
      "Connecting Indian farmers and agricultural markets with industrial buyers through reliable bulk commodity supply.",

    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Ganpati Trader",
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${manrope.variable} antialiased`}
      >
        <SiteShell>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
