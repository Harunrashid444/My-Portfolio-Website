import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Schibsted_Grotesk } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-schibsted',
})

const title = 'Harun Rashid Ansari, full-stack developer'
const description =
  'Portfolio of Harun Rashid Ansari, an MCA student and full-stack developer working with React, Python & FastAPI, and Technical Lead on TerraScope.'

// The preview image comes from app/opengraph-image.png.
export const metadata: Metadata = {
  metadataBase: new URL('https://folio-harunn.vercel.app'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Harun Rashid Ansari',
    title,
    description,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title, description },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${schibsted.variable}`}
    >
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
