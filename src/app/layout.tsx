import type { Metadata, Viewport } from "next";
import { Albert_Sans, Gloock } from "next/font/google";
import "@/lib/fontawesome";
import "./globals.css";
import { introScript } from "@/components/intro";
import { LanguageProvider } from "@/i18n/provider";
import { profile, siteUrl } from "@/data/portfolio";
import { previewImage, siteDescription, siteOpenGraph, siteTitle } from "@/lib/page-metadata";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from "@vercel/speed-insights/next";

// One grotesk for everything; one serif, only for the italic accent word in a headline.
const albertSans = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s — ${profile.name}`,
  },
  description: siteDescription,
  keywords: [
    "student developer portfolio",
    "junior software developer",
    "full-stack developer",
    "C# developer",
    "Angular developer",
    "Quebec software student",
    "Francisco Tuozzo",
    "Francisco",
    "Tuozzo",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  // No url here: each page sets its own address (see pageMetadata), so none inherits the home page's.
  openGraph: { ...siteOpenGraph, title: siteTitle, description: siteDescription, images: [previewImage] },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [previewImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#efe8dd",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The intro script below sets data-intro on <html> before React hydrates it.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className={`${albertSans.variable} ${gloock.variable} font-sans`}>
        {/* The site's chrome (navbar, footer) lives in app/(site)/layout.tsx, so games can take the whole screen. */}
        <LanguageProvider>{children}</LanguageProvider>
         <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
