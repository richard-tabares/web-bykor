'use client'

import { Mail, MapPin, MessageSquare, CheckCircle2, Loader2 } from 'lucide-react'
import { useContactStore } from '@/store/useContactStore'

const CONTACT_INFO = [
  { icon: Mail, label: 'Correo', value: 'hola@bykor.dev' },
  { icon: MessageSquare, label: 'WhatsApp', value: '+51 999 888 777' },
  { icon: MapPin, label: 'Ubicación', value: 'Trabajamos 100% remoto' },
]

export default function ContactSection() {
  const { form, status, setField, submit, reset } = useContactStore()

  const onSubmit = (e) => {
    e.preventDefault()
    submit()
  }

  return (
    <section id="contacto" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-10 rounded-2xl border border-border bg-card p-6 md:grid-cols-2 md:p-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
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
                    <p className="text-sm font-medium">{item.value}</p>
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
                    onChange={(e) => setField('email', e.target.value)}
                    placeholder="tu@correo.com"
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
