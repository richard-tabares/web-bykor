'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'

const plans = [
  {
    name: 'Emprendedor',
    monthlyPrice: 49,
    yearlyPrice: 44,
    description:
      'Perfecto para tiendas pequeñas o emprendimientos que están empezando.',
    features: [
      'Hasta 200 facturas/mes',
      '1 usuario (Cajero + Admin)',
      'Gestión de inventario básico',
      'Reportes diarios de ventas',
      'Soporte por WhatsApp',
    ],
    cta: { label: 'Elegir Emprendedor', href: '/#contacto' },
  },
  {
    name: 'Negocio',
    monthlyPrice: 99,
    yearlyPrice: 89,
    description:
      'Para restaurantes, tiendas y negocios en crecimiento con mayor volumen.',
    featured: true,
    features: [
      'Facturas ilimitadas',
      'Hasta 3 usuarios (Cajero, Supervisor, Admin)',
      'Inventario con variantes y alertas',
      'Dashboard con KPIs en vivo',
      'Reportes exportables (Excel/PDF)',
      'Múltiples Pedidos en espera',
      'Soporte prioritario 24/7',
    ],
    cta: { label: 'Elegir Negocio', href: '/#contacto' },
  },
  {
    name: 'Pro / Multi-sucursal',
    monthlyPrice: 199,
    yearlyPrice: 179,
    description:
      'Para cadenas y negocios con múltiples puntos de venta.',
    features: [
      'Facturas ilimitadas',
      'Usuarios ilimitados',
      'Inventario centralizado multi-sucursal',
      'Dashboard global y por sucursal',
      'Reportes avanzados personalizados',
      'API para integraciones externas',
      'Gestor de órdenes de compra',
      'Soporte dedicado + onboarding',
    ],
    cta: { label: 'Solicitar Demo', href: '/#contacto' },
  },
]

export default function PosPricing() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section id="precios" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Planes"
          title="Inversión clara, sin letra chica"
          description="Elige el plan que mejor se ajuste a tu negocio. Cancela cuando quieras, sin multas ni permanencias."
        />

        <div className="mt-8 flex items-center justify-center gap-3">
          <span
            className={`text-sm font-medium ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}
          >
            Mensual
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isAnnual}
            onClick={() => setIsAnnual(!isAnnual)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isAnnual ? 'bg-primary' : 'bg-secondary'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-background transition-transform ${
                isAnnual ? 'translate-x-[22px]' : 'translate-x-0.5'
              }`}
            />
          </button>
          <span
            className={`text-sm font-medium ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}
          >
            Anual{' '}
            <span className="text-xs text-primary">(Ahorra ~10%)</span>
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-xl border p-6 transition-colors md:p-8 ${
                plan.featured
                  ? 'border-primary bg-card shadow-[0_0_30px_-10px_var(--primary)]'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Más popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.description}
              </p>
              <div className="mt-5">
                <span className="font-display text-4xl font-bold">
                  ${isAnnual ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className="ml-1 text-sm text-muted-foreground">/mes</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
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
                href={plan.cta.href}
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 ${
                  plan.featured
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-card text-foreground hover:border-primary'
                }`}
              >
                {plan.cta.label}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
