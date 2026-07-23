'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'

const features = [
  'Facturación y cobros rápidos',
  'Gestión de inventario en tiempo real',
  'Alertas de stock mínimo',
  'Dashboard con KPIs de ventas',
  'Reportes exportables (Excel/PDF)',
  'Soporte por WhatsApp',
]

const periodicities = [
  {
    label: 'Mensual',
    price: '$39.000',
    period: '/mes',
    discount: null,
    featured: false,
  },
  {
    label: 'Trimestral',
    price: '$99.900',
    period: '/trimestre',
    discount: '15% dto.',
    featured: true,
  },
  {
    label: 'Anual',
    price: '$359.000',
    period: '/año',
    discount: '25% dto.',
    featured: false,
  },
]

export default function PosPricing() {
  return (
    <section id="precios" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Plan Emprendedor"
          title="Precio claro, sin letra chica"
          description="Un solo plan con la flexibilidad de pagar como más te convenga. Cancela cuando quieras."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {periodicities.map((item, i) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-xl border p-6 transition-colors md:p-8 ${
                item.featured
                  ? 'border-primary bg-card'
                  : 'border-border bg-card hover:border-primary'
              }`}
            >
              {item.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Más popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold text-accent">
                Plan {item.label}
              </h3>
              <div className="mt-5">
                <span className="font-display text-4xl font-bold">
                  {item.price}
                </span>
                <span className="ml-1 text-sm text-muted-foreground">
                  {item.period}
                </span>
              </div>
              {item.discount && (
                <p className="mt-1 text-sm font-medium text-primary">
                  Ahorras {item.discount}
                </p>
              )}
              <ul className="mt-6 flex-1 space-y-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://pos.bykor.co/signup"
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 ${
                  item.featured
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-card text-foreground hover:border-primary'
                }`}
              >
                Seleccionar Plan
                 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
