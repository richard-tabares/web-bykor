'use client'

import { useState } from 'react'
import { Mail, CheckCircle2, Loader2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useContactStore } from '@/store/useContactStore'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Correo',
    value: 'bykorsoft@gmail.com',
    href: 'mailto:bykorsoft@gmail.com',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+57 301 327 0026',
    href: 'https://wa.me/573013270026',
    target: '_blank',
  },
]

export default function ContactSection() {
  const { form, status, setField, submit, reset } = useContactStore()
  const [emailError, setEmailError] = useState(false)

  const validateEmail = (value) => {
    const valid = EMAIL_REGEX.test(value)
    setEmailError(value.length > 0 && !valid)
    return valid
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validateEmail(form.email)) return
    submit()
  }

  return (
    <section id="contacto" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-10 rounded-2xl border border-border bg-card p-6 md:grid-cols-2 md:p-10">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Contacto
            </span>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
              Cuéntanos qué te quita el sueño
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Escríbenos y agendamos ese café virtual. Te respondemos con una
              primera idea de cómo resolverlo, sin compromiso.
            </p>

            <ul className="mt-8 space-y-4">
              {CONTACT_INFO.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={item.target}
                      rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                      className="text-sm font-medium transition-colors hover:text-primary"
                    >
                      {item.value}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-primary/40 bg-primary/5 p-8 text-center">
                <CheckCircle2 className="h-10 w-10 text-primary" />
                <h3 className="mt-4 font-display text-lg font-semibold">
                  ¡Mensaje enviado!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Gracias, {form.name || 'crack'}. Te escribiremos muy pronto.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                    Nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    Correo
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setField('email', e.target.value)
                      if (emailError) validateEmail(e.target.value)
                    }}
                    onBlur={(e) => validateEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className={`w-full rounded-md border bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary ${
                      emailError ? 'border-red-400' : 'border-input'
                    }`}
                  />
                  {emailError && (
                    <p className="mt-1 text-xs text-red-400">
                      Ingresa un correo válido
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                    Teléfono <span className="text-muted-foreground">(opcional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    placeholder="Tu celular"
                    className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setField('message', e.target.value)}
                    placeholder="Cuéntanos sobre tu proyecto o problema..."
                    className="w-full resize-none rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
                {status === 'error' && (
                  <p className="text-sm text-red-400">
                    Algo salió mal. Intenta de nuevo o escríbenos directo por{' '}
                    <a
                      href="https://wa.me/573013270026"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline transition-colors hover:text-primary"
                    >
                      WhatsApp
                    </a>
                    .
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    'Enviar mensaje'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
