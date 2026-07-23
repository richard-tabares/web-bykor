'use client'

import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

export default function PosCtaBanner() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-accent bg-background p-8 text-center md:p-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
          />
          <div className="relative">
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
              ¿Listo para poner a volar las ventas de tu negocio?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground">
              Agenda una demostración en vivo o empieza a probar la plataforma hoy mismo.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://pos.bykor.co/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Crear Cuenta
              </a>
              <a
                href="https://wa.me/573013270026"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary"
              >
                <FaWhatsapp className="h-4 w-4" />
                Agendar Demo por WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
