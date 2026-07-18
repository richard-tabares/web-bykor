'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { contentService } from '@/lib/data/content-service'

const products = contentService.getProducts()

export default function ProductsSection() {
  return (
    <section
      id="productos"
      className="scroll-mt-16 border-y border-border bg-section-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Productos"
          title="Olvídate de las cuentas en papel. Conoce nuestro Sistema POS."
          description="Una plataforma en la nube, rápida y ultra intuitiva para que controles tu negocio desde el celular, la tablet o la compu, estés donde estés."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {products[0].features.map((feature, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <h3 className="font-display text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.text}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={products[0].cta.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
          >
            {products[0].cta.label}
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="inline-flex w-full items-center justify-center rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary sm:w-auto"
          >
            Más información
          </a>
        </motion.div>
      </div>
    </section>
  )
}
