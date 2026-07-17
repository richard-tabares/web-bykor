'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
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
          description="Productos propios que resuelven el día a día de negocios como el tuyo. Pruébalos o cuéntanos tu caso."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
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
              <p className="mt-1 text-sm font-medium text-primary">
                {product.focus}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {product.helpsWith}
              </p>
              <a
                href={product.cta.href}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                {product.cta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
