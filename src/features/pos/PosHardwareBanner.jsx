'use client'

import { motion } from 'framer-motion'
import { Printer, ArrowRight } from 'lucide-react'

export default function PosHardwareBanner() {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-8 md:p-12"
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
          <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Printer className="h-8 w-8" />
            </span>
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold">
                ¿Necesitas el combo completo para tu local?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Te entregamos e instalamos la tablet, la impresora térmica, el
                lector de código de barras y el cajón monedero, configurados y
                listos para facturar.
              </p>
            </div>
            <a
              href="https://wa.me/573013270026"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Cotizar Kit de Hardware POS 🖨️
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
