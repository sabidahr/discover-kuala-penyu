import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kuala Penyu, Sabah | Quiet beaches, island days & village life',
  description:
    'Discover Kuala Penyu on the west coast of Sabah, Malaysia: peaceful beaches, Pulau Tiga island trips, Dusun Tatana culture, fresh seafood, mangrove river cruises and slow village life.',
  generator: 'v0.app',
  keywords: [
    'Kuala Penyu',
    'Sabah',
    'Malaysia',
    'Pulau Tiga',
    'Borneo beaches',
    'Klias wetlands',
    'Sabah travel',
  ],
  openGraph: {
    title: 'Kuala Penyu, Sabah',
    description:
      'A peaceful coastal escape on Borneo’s west coast — beaches, islands, seafood and village life.',
    images: ['/images/hero.png'],
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6fafa',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
