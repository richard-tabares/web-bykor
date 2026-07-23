'use client'

import { useState, useRef, useEffect } from 'react'
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/data/navigation'
import { useNavStore } from '@/store/useNavStore'
import { contentService } from '@/lib/data/content-service'
import { Icon } from '@/components/Icon'

const products = contentService.getProducts()
const services = contentService.getServices()
const productosLink = NAV_LINKS.find((l) => l.href === '/#productos')
const serviciosLink = NAV_LINKS.find((l) => l.href === '/#servicios')

export default function Header() {
  const pathname = usePathname()
  const isPosPage = pathname === '/productos/pos'
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useNavStore()
  const [activeMegaMenu, setActiveMegaMenu] = useState(null)
  const [hoveredProduct, setHoveredProduct] = useState(null)
  const [hoveredService, setHoveredService] = useState(null)
  const [expandedMobileSection, setExpandedMobileSection] = useState(null)
  const [activeSection, setActiveSection] = useState('inicio')
  const hoverTimeout = useRef(null)

  useEffect(() => {
    if (pathname !== '/') return
    const sectionIds = ['inicio', 'servicios', 'productos', 'portafolio', 'contacto']
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (intersecting.length > 0) {
          setActiveSection(intersecting[0].target.id)
        }
      },
      { rootMargin: '-80px 0px -50% 0px', threshold: 0 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (pathname === '/productos/pos') setActiveSection('productos')
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMegaMenu(null)
        setHoveredProduct(null)
        setHoveredService(null)
      }
    }
    if (activeMegaMenu) {
      document.addEventListener('keydown', onKeyDown)
      return () => document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeMegaMenu])

  const handleMegaMenuEnter = (menu) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    setActiveMegaMenu(menu)
    if (menu === '/#productos' && !hoveredProduct && products.length > 0) {
      setHoveredProduct(products[0])
    }
    if (menu === '/#servicios' && !hoveredService && services.length > 0) {
      setHoveredService(services[0])
    }
  }

  const handleMegaMenuLeave = () => {
    hoverTimeout.current = setTimeout(() => {
      setActiveMegaMenu(null)
      setHoveredProduct(null)
      setHoveredService(null)
    }, 300)
  }

  const closeMegaMenu = () => {
    setActiveMegaMenu(null)
    setHoveredProduct(null)
    setHoveredService(null)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a
          href="#inicio"
          className="flex items-center gap-2"
          onClick={closeMobileMenu}
        >
          <Image
            src="/logo-bykor-complete.svg"
            alt="Bykor"
            width={104}
            height={32}
            className="h-8 w-auto"
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li
              key={link.href}
              {...(link.megaMenu
                ? {
                    onMouseEnter: () => handleMegaMenuEnter(link.href),
                    onMouseLeave: handleMegaMenuLeave,
                  }
                : {})}
            >
              <a
                href={link.href}
                onClick={link.megaMenu ? closeMegaMenu : undefined}
                className={`flex items-center gap-0.5 text-sm font-medium transition-colors ${
                      activeSection === link.href.replace('/#', '')
                        ? 'text-accent'
                        : 'text-foreground hover:text-primary'
                    }`}
              >
                {link.label}
                {link.megaMenu && (
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      activeMegaMenu === link.href ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          {isPosPage && (
            <a
              href="https://pos.bykor.co/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary"
            >
              Registrarse
            </a>
          )}
          <a
            href="https://wa.me/573013270026"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <FaWhatsapp className="mr-2 h-4 w-4" />
            Hablemos
          </a>
        </div>

        <button
          type="button"
          onClick={toggleMobileMenu}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground md:hidden"
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {activeMegaMenu === '/#productos' && productosLink && (
        <div
      onMouseEnter={() => handleMegaMenuEnter('/#productos')}
      onMouseLeave={handleMegaMenuLeave}
      className="absolute left-0 right-0 top-[calc(100%+10px)] mx-auto max-w-[calc(100%-2rem)] rounded-xl border border-border bg-background/95 backdrop-blur-xl md:max-w-[calc(100%-3rem)] lg:max-w-6xl"
    >
      <div className="grid grid-cols-2 ">
        <div className="bg-background p-8 rounded-l-xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon
                    name={productosLink.megaMenu.icon}
                    className="h-5 w-5"
                  />
                </span>
                <h3 className="font-display text-lg font-semibold">
                  {productosLink.megaMenu.title}
                </h3>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {productosLink.megaMenu.description}
              </p>
              <ul className="space-y-3">
                {products.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredProduct(product)}
                      className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                        hoveredProduct?.id === product.id
                          ? 'text-primary'
                          : 'text-foreground hover:text-primary/80'
                      }`}
                    >
                      <Icon name={product.icon} className="h-4 w-4 shrink-0" />
                      {product.name}
                      {hoveredProduct?.id === product.id && (
                        <span className="ml-0.5">&gt;</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {hoveredProduct && (
              <div className="relative overflow-hidden bg-section-alt p-8 rounded-r-xl">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                    maskImage:
                      'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)',
                  }}
                />
                <div className="relative z-10">
                  <h3 className="mb-4 font-display text-lg font-semibold">
                    {hoveredProduct.name}
                  </h3>
                  <ul className="space-y-3">
                    {hoveredProduct.features?.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-primary" />
                        <span className="text-sm text-muted-foreground">
                          {feature.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-row gap-3">
                    <a
                      href={hoveredProduct.cta.href}
                      className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      {hoveredProduct.cta.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href={hoveredProduct.ctaSecondary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {hoveredProduct.ctaSecondary.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeMegaMenu === '/#servicios' && serviciosLink && (
        <div
      onMouseEnter={() => handleMegaMenuEnter('/#servicios')}
      onMouseLeave={handleMegaMenuLeave}
      className="absolute left-0 right-0 top-[calc(100%+10px)] mx-auto max-w-[calc(100%-2rem)] rounded-xl border border-border bg-background/95 backdrop-blur-xl md:max-w-[calc(100%-3rem)] lg:max-w-6xl"
    >
      <div className="grid grid-cols-2">
        <div className="bg-background p-8 rounded-l-xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon
                    name={serviciosLink.megaMenu.icon}
                    className="h-5 w-5"
                  />
                </span>
                <h3 className="font-display text-lg font-semibold">
                  {serviciosLink.megaMenu.title}
                </h3>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {serviciosLink.megaMenu.description}
              </p>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredService(service)}
                      className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                        hoveredService?.id === service.id
                          ? 'text-primary'
                          : 'text-foreground hover:text-primary/80'
                      }`}
                    >
                      <Icon name={service.icon} className="h-4 w-4 shrink-0" />
                      {service.title}
                      {hoveredService?.id === service.id && (
                        <span className="ml-0.5">&gt;</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {hoveredService && (
              <div className="relative overflow-hidden bg-section-alt p-8 rounded-r-xl">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                    maskImage:
                      'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)',
                  }}
                />
                <div className="relative z-10">
                  <h3 className="mb-4 font-display text-lg font-semibold">
                    {hoveredService.title}
                  </h3>
                  <ul className="space-y-3">
                    {hoveredService.features?.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-primary" />
                        <span className="text-sm text-muted-foreground">
                          {feature.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/#servicios"
                    className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    Ver más
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {isMobileMenuOpen && (
        <div className="min-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {NAV_LINKS.map((link) =>
              link.megaMenu ? (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedMobileSection(
                        expandedMobileSection === link.href ? null : link.href
                      )
                    }
                    className={`flex w-full items-center justify-between py-3 text-sm font-medium transition-colors ${
                        activeSection === link.href.replace('/#', '')
                          ? 'text-accent'
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedMobileSection === link.href ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expandedMobileSection === link.href && (
                    <div className="ml-4 space-y-1 pb-3">
                      {(link.href === '/#productos'
                        ? products
                        : services
                      ).map((item) => (
                        <a
                          key={item.id}
                          href={link.href === '/#productos' ? item.cta.href : '/#servicios'}
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card hover:text-primary"
                        >
                          <Icon
                            name={item.icon}
                            className="h-4 w-4 shrink-0"
                          />
                          {item.name || item.title}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMobileMenu}
                    className={`block py-3 text-sm font-medium transition-colors ${
                        activeSection === link.href.replace('/#', '')
                          ? 'text-accent'
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            )}
            {isPosPage && (
              <li className="py-1">
                <a
                  href="https://pos.bykor.co/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="block rounded-md border border-border px-4 py-2 text-center text-sm font-semibold text-foreground transition-colors hover:border-primary"
                >
                  Registrarse
                </a>
              </li>
            )}
            <li className="py-1">
              <a
                href="https://wa.me/573013270026"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <FaWhatsapp className="h-4 w-4" />
                Hablemos
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
