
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
  metadataBase: new URL("https://ganpati-trader.vercel.app"),

  title: {
    default:
      "Ganpati Traders | Agricultural Commodity Supplier in Rajasthan",
    template: "%s | Ganpati Traders",
  },

  description:
    "Ganpati Traders is a GST and Udyam registered agricultural commodity trader in Aklera, Jhalawar, Rajasthan. We supply soybean, mustard seeds, wheat, maize, coriander and chana in bulk to oil mills, processing plants and wholesale buyers across India.",

  applicationName: siteConfig.name,

  keywords: [
    "Ganpati Traders",
    "Soybean supplier in Rajasthan",
    "Bulk soybean supplier",
    "Mustard seeds supplier in Rajasthan",
    "Bulk mustard seeds supplier",
    "Soybean wholesale trader",
    "Mustard supplier for oil mills",
    "Soybean supplier for processing plants",
    "Agricultural commodity supplier India",
    "Grain trader Rajasthan",
    "Soybean trader Jhalawar",
    "Mustard trader Aklera",
    "Bulk wheat supplier",
    "Coriander wholesale supplier",
    "Hadoti mustard supplier",
    "Hadoti soybean supplier",
    "Hadoti maize supplier",
    "Bulk chana supplier",
    "Bulk maize supplier Rajasthan",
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
      "Ganpati Traders | Bulk Agricultural Commodity Supplier",

    description:
      "Connecting Indian farmers and agricultural markets with industrial buyers through reliable bulk commodity supply.",

    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Ganpati Traders",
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
