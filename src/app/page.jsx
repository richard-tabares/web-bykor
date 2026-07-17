import Header from '@/components/Header'
import Hero from '@/features/hero/Hero'
import ServicesSection from '@/features/services/ServicesSection'
import ProductsSection from '@/features/products/ProductsSection'
import PortfolioSection from '@/features/portfolio/PortfolioSection'
import ProcessSection from '@/features/process/ProcessSection'
import ContactSection from '@/features/contact/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <ProductsSection />
        <PortfolioSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
