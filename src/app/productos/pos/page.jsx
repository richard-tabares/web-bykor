import Header from '@/components/Header'
import PosHero from '@/features/pos/PosHero'
import PosStats from '@/features/pos/PosStats'
import PosComparison from '@/features/pos/PosComparison'
import PosFeatures from '@/features/pos/PosFeatures'
import PosHardwareBanner from '@/features/pos/PosHardwareBanner'
import PosPricing from '@/features/pos/PosPricing'
import PosFaq from '@/features/pos/PosFaq'
import PosCtaBanner from '@/features/pos/PosCtaBanner'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'DynoPOS — El POS inteligente para facturar y controlar tu inventario | Bykor',
  description:
    'Control de inventario y gestión de ventas para tu negocio. Sin permanencia, sin costos ocultos. Pruébalo gratis.',
  openGraph: {
    title: 'DynoPOS — El POS inteligente para tu negocio',
    description:
      'Control de inventario y gestión de ventas para tu negocio. Sin permanencia, sin costos ocultos.',
    url: 'https://bykor.co/productos/pos',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://bykor.co/productos/pos' },
}

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'DynoPOS',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Android, iOS, Windows, Linux, Web',
  description:
    'Sistema POS para facturación electrónica, control de inventario y gestión de ventas.',
  offers: [
    {
      '@type': 'Offer',
      price: '39000',
      priceCurrency: 'COP',
      name: 'Plan Mensual',
    },
    {
      '@type': 'Offer',
      price: '99900',
      priceCurrency: 'COP',
      name: 'Plan Trimestral',
    },
    {
      '@type': 'Offer',
      price: '359000',
      priceCurrency: 'COP',
      name: 'Plan Anual',
    },
  ],
}

export default function PosPage() {
  return (
    <>
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
        <PosHero />
        <PosStats />
        <PosComparison />
        <PosFeatures />
        <PosHardwareBanner />
        <PosPricing />
        <PosFaq />
        <PosCtaBanner />
      </main>
      <Footer />
    </>
  )
}
