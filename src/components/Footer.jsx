import Image from 'next/image'
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import { NAV_LINKS } from '@/data/navigation'
import PRODUCTS from '@/data/products.json'

const SOCIALS = [
  { icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/bykorsoft/' },
  { icon: FaFacebook, label: 'Facebook', href: 'https://www.facebook.com/bykorsoft' },
  { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/573013270026' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="/#inicio">
              <Image
                src="/logo-bykor-complete.svg"
                alt="Bykor"
                width={104}
                height={32}
                className="h-8 w-auto"
              />
            </a>
            <div className="mt-4">
              <div className="flex gap-3">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    target='_blank'
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Nos mueve construir tecnología útil, moderna y escalable.
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <h3 className="text-sm font-semibold">Navegación</h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <h3 className="text-sm font-semibold">Productos</h3>
            <ul className="mt-4 space-y-3">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href="/#productos"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {year} Bykor. Todos los derechos reservados.</p>
          {/* <p>Hecho con 🤍 por <a href="https://richardtabares.dev/" target='_blank' className="text-accent hover:underline">
            Richard Tabares
          </a> </p> */}
        </div>
      </div>
    </footer>
  )
}
