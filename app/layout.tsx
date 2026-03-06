import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MobileCallButton } from "@/components/mobile-call-button"
import { LocalBusinessSchema } from "@/components/schema-markup"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Cape Coral Plumbing | #1 Plumber in Cape Coral FL",
    template: "%s | Cape Coral Plumbing",
  },
  description:
    "Cape Coral's most trusted plumber. 24/7 emergency plumbing, drain cleaning, water heater repair & residential plumbing. Licensed & insured. Call now!",
  keywords: [
    "plumber cape coral fl",
    "emergency plumber cape coral",
    "residential plumbing cape coral",
    "drain cleaning cape coral",
    "water heater repair cape coral",
    "commercial plumbing cape coral",
  ],
  authors: [{ name: "Cape Coral Plumbing" }],
  creator: "Cape Coral Plumbing",
  metadataBase: new URL("https://capecoralplumbing.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://capecoralplumbing.com",
    siteName: "Cape Coral Plumbing",
    title: "Cape Coral Plumbing | #1 Plumber in Cape Coral FL",
    description:
      "Cape Coral's most trusted plumber. 24/7 emergency plumbing, drain cleaning, water heater repair & residential plumbing. Licensed & insured.",
    images: [{ url: "/images/hero-plumber.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cape Coral Plumbing | #1 Plumber in Cape Coral FL",
    description:
      "Cape Coral's most trusted plumber. 24/7 emergency plumbing, drain cleaning, water heater repair & residential plumbing.",
    images: ["/images/hero-plumber.jpg"],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#1e3a5f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <LocalBusinessSchema />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCallButton />
        <Analytics />
      </body>
    </html>
  )
}
