import React from "react";
import "./global.css";
import { Metadata } from "next";
import { Inter } from "next/font/google";
import { canela_th } from "./lib/fonts";
import SomeT from "./components/@ui/some-text";
import { baseUrl } from "./sitemap";

export const metadata: Metadata = {
  // Resolves every relative canonical / OG URL against the indexed host
  metadataBase: new URL(baseUrl),
  title: {
    default: "Sumit Mor - Developer Advocate & Content Creator",
    // Child pages set a short title; the brand is appended for the SERP
    template: "%s | Sumit Mor",
  },
  description:
    "Developer Advocate at VideoSDK.live & Content Creator sharing journey in tech through blogs, videos, and tutorials. Connecting AI, Tech & society",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Sumit Mor - Developer Advocate & Content Creator",
    description:
      "Developer Advocate at VideoSDK.live & Content Creator sharing journey in tech through blogs, videos, and tutorials. Connecting AI, Tech & society",
    siteName: "Sumit Mor",
    images: [
      {
        url: "https://sumitso.in/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sumit Mor - Developer Advocate & Content Creator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumit Mor - Developer Advocate & Content Creator",
    description:
      "Developer Advocate at VideoSDK.live & Content Creator sharing journey in tech through blogs, videos, and tutorials. Connecting AI, Tech & society",
    images: ["https://sumitso.in/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Allow full-length snippets and large image previews in results
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["900"],
  display: "swap",
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#f6f5f1] w-full lg:mx-auto">
        <div className={`bg-white text-center ${canela_th.className} py-2 text-sm`}>
          I'm on X - <a href="https://x.com/howdevyou" className="text-black underline" target="_blank" rel="noopener noreferrer">Follow me</a> for updates and insights!
        </div>
        <main className="flex-auto min-w-0 flex flex-col md:px-0">
          <div className="min-w-full text-center">{children}</div>
        </main>
      </body>
    </html>
  );
}
