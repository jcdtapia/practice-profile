import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import { DevTools } from "@/components/dev/dev-tools"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { profile } from "@/content/profile"
import { activePalette } from "@/content/theme"
import { paletteCss } from "@/lib/palettes"
import { siteDescription, siteTitle, siteUrl } from "@/lib/site"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${profile.name}`,
  },
  description: siteDescription,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: siteTitle,
    description: siteDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // next-themes adds the "dark" class before React loads, so this is expected.
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      data-palette={activePalette}
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        {/*
          Colors for all 8 palettes; data-palette on <html> picks one.
          `href` + `precedence` let React place this in <head> and manage it
          itself, so other <head> changes (Next.js dev styles, browser
          extensions) can't cause hydration mismatches.
        */}
        <style href="palettes" precedence="default">
          {paletteCss()}
        </style>
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          {/* Owner-only tool: exists only while running `npm run dev`. */}
          <DevTools livePalette={activePalette} />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
