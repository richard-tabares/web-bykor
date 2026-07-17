import Image from 'next/image'
import { GitBranch, Link as LinkIcon, AtSign } from 'lucide-react'
import { NAV_LINKS } from '@/data/navigation'

const SOCIALS = [
  { icon: GitBranch, label: 'GitHub', href: '#' },
  { icon: LinkIcon, label: 'LinkedIn', href: '#' },
  { icon: AtSign, label: 'Correo', href: '#' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#inicio">
              <Image
                src="/logo-bykor-complete.svg"
                alt="Bykor"
                width={104}
                height={32}
                className="h-8 w-auto"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Creamos el software que tu negocio necesita para dejar de perder
              tiempo.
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

          <div>
            <h3 className="text-sm font-semibold">Síguenos</h3>
            <div className="mt-4 flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {year} Bykor. Todos los derechos reservados.</p>
          <p>Hecho con 🤍 por <a href="https://richardtabares.dev/" target='_blank' className="text-accent hover:underline">
            Richard Tabares
          </a> </p>
        </div>
      </div>
    </footer>
  )
}
