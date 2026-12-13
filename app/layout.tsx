import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { InitialLoadingScreen } from "@/components/site/loading-screen"
import "./globals.css"

export const metadata: Metadata = {
  title: "Smart Brain Creations | Gen AI-Integrated Creative & Digital Labs",
  description: "NEP 2020-aligned Creative and Digital Labs for Classes 1–12, integrating Gen AI with animation, visual effects, gaming and comics through Smart Brain Creations.",
  applicationName: "Smart Brain Creations",
  generator: "v0.app",
  keywords: ["creative lab for schools", "digital lab", "NEP 2020", "AVGC sector", "Gen AI learning", "game development", "animation", "Bangalore"],
  openGraph: {
    title: "Smart Brain Creations | Gen AI-Integrated Creative & Digital Labs",
    description: "NEP 2020-aligned, hands-on learning in creative practice, Gen AI and the AVGC sector for Classes 1–12.",
    type: "website",
    locale: "en_IN",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#5f117c",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <noscript><style>{".loading-screen { display: none !important; }"}</style></noscript>
        <InitialLoadingScreen />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
