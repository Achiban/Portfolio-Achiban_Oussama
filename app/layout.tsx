import React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Oussama Achiban | Portfolio - Master Ingénieur Systèmes Information",
  description:
    "Portfolio professionnel d'Oussama Achiban. Master 1 Ingénieur Systèmes d'Information. Spécialisé en Machine Learning, Analyse de données et Data Science.",
  keywords: [
    "Oussama Achiban",
    "Portfolio",
    "Master",
    "Systèmes Information",
    "Machine Learning",
    "Data Science",
    "Développeur",
    "Ingénieur",
  ],
  authors: [{ name: "Oussama Achiban" }],
  creator: "Oussama Achiban",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://oussama-achiban.com",
    siteName: "Oussama Achiban - Portfolio",
    title: "Oussama Achiban | Portfolio",
    description: "Master 1 Ingénieur Systèmes d'Information. Machine Learning, Data Science, Développement Web.",
  },
  icons: {
    icon: "/image.png",
    apple: "/image.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
