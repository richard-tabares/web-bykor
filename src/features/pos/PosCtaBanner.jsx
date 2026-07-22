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
          className="relative overflow-hidden rounded-2xl bg-background p-8 text-center shadow-[0_0_60px_-15px_var(--primary)] md:p-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="relative">
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
              ¿Listo para poner a volar las ventas de tu negocio?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground">
              Agenda una demostración en vivo de 15 minutos o empieza a probar la
              plataforma hoy mismo.
            </p>
            <a
              href="https://wa.me/573013270026"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <FaWhatsapp className="h-4 w-4" />
              Agendar Demo por WhatsApp 💬
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
