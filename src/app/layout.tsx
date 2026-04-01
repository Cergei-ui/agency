import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Creative Agency | Award-Winning Digital Design',
  description: 'We are a creative agency specializing in branding, web design, marketing, video production, and photography. Transform your brand with stunning digital experiences.',
  keywords: ['creative agency', 'branding', 'web design', 'marketing', 'video production', 'photography', 'digital agency'],
  openGraph: {
    title: 'Creative Agency | Award-Winning Digital Design',
    description: 'We are a creative agency specializing in branding, web design, marketing, video production, and photography.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
