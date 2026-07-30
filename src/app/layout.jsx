import { Space_Grotesk, Inter } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteUrl = 'https://bykor.co'

export const metadata = {
  metadataBase: new URL('https://bykor.co'),
  title: 'Bykor — Creamos el software que tu negocio necesita',
  description:
    'Desarrollo de software a la medida, sitios web y productos digitales para que tu negocio deje de perder tiempo. Código limpio, entregas rápidas.',
  verification: {
    google: 'yGuksA1KKpzR87_z9D-nL12kE1tCaeWyp45GvB4pHfA',
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Bykor — Creamos el software que tu negocio necesita',
    description:
      'Desarrollo de software a la medida, sitios web y productos digitales para que tu negocio deje de perder tiempo. Código limpio, entregas rápidas.',
    url: siteUrl,
    siteName: 'Bykor',
    locale: 'es_CO',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bykor — Creamos el software que tu negocio necesita',
    description:
      'Desarrollo de software a la medida, sitios web y productos digitales para que tu negocio deje de perder tiempo. Código limpio, entregas rápidas.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
}

export const viewport = {
  colorScheme: 'dark',
  themeColor: '#1a222e',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Bykor',
  url: siteUrl,
  logo: `${siteUrl}/logo-bykor-complete.svg`,
  description:
    'Desarrollo de software a la medida, sitios web y productos digitales.',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+57-319-388-4202',
      contactType: 'sales',
      availableLanguage: ['Spanish'],
    },
  ],
  sameAs: ['https://wa.me/573193884202'],
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} bg-background`}
    >
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <GoogleAnalytics gaId="G-6L7GEY2X9W" />
      </body>
    </html>
  )
}
