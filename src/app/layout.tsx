import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { site } from "@/lib/site";
import { Analytics } from "@/components/seo/Analytics";

// Two typefaces, both variable, both OFL:
//  · Fraunces — the display serif. `opsz` gives it real optical sizes (chunky
//    and warm at hero scale, refined at 24px) and `SOFT` rounds its serifs, so
//    it reads gentle rather than bookish. The italic is a separate,
//    non-preloaded instance (`font-display-italic`): it only appears below the
//    fold (the signature, pull quotes), so it shouldn't compete with the hero
//    for bandwidth on first load.
//  · Source Sans 3 — a humanist sans for body and UI, very legible at 16–18px.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
  style: ["normal"],
});
const frauncesItalic = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces-italic",
  axes: ["opsz", "SOFT"],
  style: ["italic"],
  preload: false,
});
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    // Fallback only — the homepage sets its own (see app/(site)/page.tsx).
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  // No `keywords`: Google ignores <meta name="keywords">, and Bing treats a
  // long one as a spam signal. Topics reach search engines through the copy
  // and `knowsAbout` in JSON-LD (site.topics) instead.
  manifest: "/manifest.webmanifest",
  // Search Console / Bing Webmaster verification, set per environment.
  verification: {
    google: site.verification.google || undefined,
    other: site.verification.bing
      ? { "msvalidate.01": site.verification.bing }
      : undefined,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  // Deliberately no `alternates.canonical`, og:title/og:url or twitter:title
  // here. Next merges metadata shallowly, so anything set at the root is
  // inherited by every page that doesn't override it — a root canonical of "/"
  // once told Google that /privacy and /terms were duplicates of the homepage,
  // and nine pages shared the homepage's og:title and og:url. Each page sets
  // all of these together through `pageMetadata` (src/lib/seo.ts).
  openGraph: {
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
  },
};

/**
 * The browser chrome takes the brand forest, so the page doesn't end at a strip
 * of system grey. Declared here rather than in `metadata` — Next wants
 * theme-color and viewport in their own export.
 */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f2e8" },
    { media: "(prefers-color-scheme: dark)", color: "#174238" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${frauncesItalic.variable} ${sourceSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col bg-paper text-forest">
        {children}
        <Analytics />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "var(--color-forest)",
              color: "var(--color-paper)",
              border: "1px solid var(--color-sage-deep)",
            },
          }}
        />
      </body>
    </html>
  );
}
