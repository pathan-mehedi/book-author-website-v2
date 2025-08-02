import type React from "react"
import type { Metadata } from "next"
import { Crimson_Text, Inter } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-crimson",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Victoria Ashworth - Award-Winning Novelist",
  description:
    "Award-winning novelist crafting literary works that explore the depths of human experience. Discover contemporary fiction, historical novels, and speculative literature.",
  keywords:
    "Victoria Ashworth, novelist, contemporary fiction, historical fiction, literary fiction, award-winning author",
  authors: [{ name: "Victoria Ashworth" }],
  creator: "Mehedi Pathan",
  openGraph: {
    title: "Victoria Ashworth - Award-Winning Novelist",
    description: "Award-winning novelist crafting literary works that explore the depths of human experience.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Victoria Ashworth - Award-Winning Novelist",
    description: "Award-winning novelist crafting literary works that explore the depths of human experience.",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${crimsonText.variable} ${inter.variable}`}>
      <body className={crimsonText.className}>
        <Navigation />
        <main className="pt-28">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
