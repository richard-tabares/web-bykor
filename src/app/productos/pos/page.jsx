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

export default function PosPage() {
  return (
    <>
      <Header />
      <main>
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
