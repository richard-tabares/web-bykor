'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Icon } from '@/components/Icon'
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
          title="Soluciones listas para trabajar"
          description="Productos propios listos para usar. Elígelos, pruébalos o cuéntanos qué necesitas."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon name={product.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">
                {product.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {product.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature.title}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <a
                  href={product.cta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {product.cta.label}
                </a>
                <a
                  href="/productos/pos"
                  className="inline-flex items-center justify-center rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary"
                >
                  Más información
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
