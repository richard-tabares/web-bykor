'use client'

import { Menu, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import Image from 'next/image'
import { NAV_LINKS } from '@/data/navigation'
import { useNavStore } from '@/store/useNavStore'

export default function Header() {
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useNavStore()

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
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://wa.me/573013270026"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 md:inline-flex"
        >
          <FaWhatsapp className="mr-2 h-4 w-4" />
          Hablemos
        </a>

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

      {isMobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="block py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href="https://wa.me/573013270026"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground"
              >
                <FaWhatsapp className="mr-2 h-4 w-4" />
                Hablemos
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
