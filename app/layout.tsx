import React, { Suspense } from "react"
import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CookieConsent } from "@/components/cookie-consent"
import { GclidProvider } from "@/components/gclid-provider"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import "./globals.css"

export const revalidate = 0

const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Melhores Casinos Online em Porto 2026 | MelhoresCasinosFaro",
  description:
    "Compare os melhores casinos online licenciados pelo SRIJ para jogadores no Porto e em Portugal. Análises editoriais, critérios transparentes e jogo responsável.",
  keywords: [
    "casinos online porto",
    "melhores casinos porto",
    "casinos online portugal",
    "operadores licenciados SRIJ",
    "comparador casino porto",
  ],
  authors: [{ name: SITE_NAME }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Melhores Casinos Online em Porto 2026 | MelhoresCasinosFaro",
    description:
      "Guia editorial para comparar os melhores casinos online licenciados no Porto e em Portugal.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "pt_PT",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#1C1917",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt">
      <body
        className={`${plusJakarta.className} font-sans antialiased min-h-screen flex flex-col bg-gradient-to-b from-[#1C1917] to-[#292524]`}
      >
        <script
          defer
          src="https://analytics.antetechnologies.com/script.js"
          data-website-id="a37b3516-cf67-43d5-8e68-a0374d095dd5"
        ></script>
        <Suspense>
          <GclidProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieConsent />
          </GclidProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
