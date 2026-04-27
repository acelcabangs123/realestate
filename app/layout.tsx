import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Luxury Estates | Premium Real Estate Agent',
  description: 'Find your dream home with our premium real estate services. Expert agent specializing in luxury properties.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/realestate.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/realestate.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/realestate.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/realestate.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
