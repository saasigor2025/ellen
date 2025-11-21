import type React from "react"
import type { Metadata } from "next"
import { Crimson_Pro, Work_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
})

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Ellen Kwiatkowski - Formação em Ativação da Kundalini",
  description:
    "Formação de Facilitadores da Kundalini. Um mergulho profundo no despertar da tua energia vital e no poder criador que habita em ti.",
  keywords: "kundalini, terapeuta, formação, energia vital, despertar espiritual, terapia integrativa",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${workSans.variable} ${crimsonPro.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
