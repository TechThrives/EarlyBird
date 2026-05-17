import type { Metadata } from "next";
import { Geist_Mono, Nunito } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

import QueryProvider from "@/providers/query-provider";
import { ThemeProvider } from "next-themes";
import { site } from "@/lib/constants";
import SonnerToaster from "@/components/toaster";

const fontSans = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const fontSerif = localFont({
  src: "../public/assets/fonts/ruigslay.otf",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: site.metadata.title,
  description: site.metadata.description,
  openGraph: {
    title: site.metadata.title,
    description: site.metadata.description,
    url: site.siteUrl,
    type: "website",
    siteName: site.siteName,
    images: [
      {
        url: "/assets/images/og.png",
        width: 1200,
        height: 630,
        alt: site.metadata.title,
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable} ${fontSerif.variable} font-sans h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-background">
        <QueryProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <SonnerToaster />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
