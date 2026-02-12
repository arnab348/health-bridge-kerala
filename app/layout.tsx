import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Noto_Sans_Malayalam, Noto_Sans_Devanagari } from "next/font/google"
import { AuthProvider } from "@/lib/auth-context"
import { I18nProvider } from "@/lib/i18n/context"
import { Suspense } from "react"
import { MobileHeader } from "@/components/mobile/mobile-header"
import { FloatingChatbot } from "@/components/floating-chatbot"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  display: "swap",
  variable: "--font-noto-malayalam",
})

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  variable: "--font-noto-devanagari",
})

export const metadata: Metadata = {
  title: "Health Bridge Kerala - Digital Health Records",
  description: "Digital Health Record Management System for Migrant Workers in Kerala",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans ${inter.variable} ${jetbrainsMono.variable} ${notoMalayalam.variable} ${notoDevanagari.variable}`}
      >
        <Suspense fallback={null}>
          <I18nProvider>
            <AuthProvider>
              <MobileHeader />
              {children}
              <FloatingChatbot />
            </AuthProvider>
          </I18nProvider>
        </Suspense>
      </body>
    </html>
  )
}
