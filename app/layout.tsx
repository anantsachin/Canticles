import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Canticle – The Event Company | We Create Moments",
  description:
    "From weddings to corporate events, we bring your celebrations to life. Based in Gwalior, delivering unforgettable experiences since 2023.",
  keywords: "event planning, weddings, corporate events, Gwalior, celebrations, party planning",
  authors: [{ name: "Canticle – The Event Company" }],
  creator: "Canticle – The Event Company",
  publisher: "Canticle – The Event Company",
  openGraph: {
    title: "Canticle – The Event Company | We Create Moments",
    description: "From weddings to corporate events, we bring your celebrations to life.",
    url: "https://canticletheeventcompany.com",
    siteName: "Canticle – The Event Company",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Canticle – The Event Company | We Create Moments",
    description: "From weddings to corporate events, we bring your celebrations to life.",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
