import type { Metadata } from 'next'
import { Outfit, DM_Sans } from 'next/font/google'
import './globals.css'

/* ── Polices Google via next/font (auto-hébergées, zéro requête externe) ── */
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
})

/* ── Métadonnées SEO ── */
export const metadata: Metadata = {
  title: 'Xavier Degraux — Expert LinkedIn Indépendant',
  description:
    'Consultant et formateur LinkedIn pour entreprises en France, Belgique et Luxembourg. Formations, social selling, employee advocacy, personal branding B2B.',
  keywords: [
    'expert LinkedIn',
    'formation LinkedIn',
    'social selling',
    'employee advocacy',
    'consultant LinkedIn Belgique',
    'personal branding B2B',
  ],
  authors: [{ name: 'Xavier Degraux', url: 'https://xavierdegraux.be' }],
  icons: {
    icon: '/logo (2).png',
    shortcut: '/logo (2).png',
    apple: '/logo (2).png',
  },
  openGraph: {
    title: 'Xavier Degraux — Expert LinkedIn Indépendant',
    description:
      'Formations, consultance et conférences LinkedIn pour transformer votre visibilité en résultats business réels.',
    url: 'https://xavierdegraux.be',
    siteName: 'Xavier Degraux',
    images: [
      {
        url: '/logo (2).png',
        width: 1200,
        height: 630,
        alt: 'Xavier Degraux Logo',
      },
    ],
    type: 'website',
    locale: 'fr_BE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Xavier Degraux — Expert LinkedIn Indépendant',
    description: 'Formations, consultance et conférences LinkedIn pour transformer votre visibilité en résultats business réels.',
    images: ['/logo (2).png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${outfit.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body style={{ fontFamily: 'var(--font-body)' }} suppressHydrationWarning>{children}</body>
    </html>
  )
}
