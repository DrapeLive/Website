import type { Metadata } from "next";
import { Suspense } from "react";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import { CampaignAttribution } from "@/components/campaignAttribution";
import { JsonLd } from "@/components/json-ld";
import { siteSchema } from "@/lib/schema";
import { HOME_TITLE, SITE_DESCRIPTION, SITE_URL } from "@/lib/site";
import "./globals.css";

const alegreya = Alegreya({
  subsets: ["latin"],
  variable: "--font-alegreya",
});

const alegreyaSans = Alegreya_Sans({
  weight: "500",
  subsets: ["latin"],
  variable: "--font-alegreya-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${HOME_TITLE} | Drape`,
    template: "%s | Drape",
  },

  description: SITE_DESCRIPTION,

  authors: [
    { name: "Fahad", url: "https://justfahad.me" },
    { name: "Muflih", url: "https://muflih.drapelive.in/" },
  ],
  creator: "Drape",
  publisher: "Drape",

  applicationName: "Drape",

  verification: {
    google: "buQyx0f3emsnqiaWiw2TxBCYLEwbDl--60Ptyc356Ls",
  },

  appleWebApp: {
    title: "Drape",
  },

  robots: {
    index: true,
    follow: true,
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${alegreya.variable} ${alegreyaSans.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd data={siteSchema} />
        <Suspense fallback={null}>
          <CampaignAttribution />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
