'use client'

import { motion } from 'framer-motion'
import { ShoppingCart, Package, BarChart3, Shield } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'

const features = [
  {
    icon: ShoppingCart,
    title: 'Facturación y Ventas al Vuelo',
    description:
      'Ventas ultra rápidas, gestión de múltiples órdenes/pedidos en espera simultáneos y cobros mixtos.',
  },
  {
    icon: Package,
    title: 'Inventario e Insumos en Vivo',
    description:
      'Control de stock en tiempo real, alertas de stock mínimo, gestión de variantes (tallas/sabores) y productos compuestos.',
  },
  {
    icon: BarChart3,
    title: 'Métricas y Reportes Dinámicos',
    description:
      'Dashboard interactivo con KPIs de ventas del día, productos más vendidos, horas pico y reportes exportables en Excel/PDF.',
  },
  {
    icon: Shield,
    title: 'Seguridad, Roles y Hardware',
    description:
      'Permisos seguros para Cajero, Supervisor y Admin. Integración nativa con impresoras térmicas (soporte RawBT en Android), lectores de barras y cajones monederos.',
  },
]

export default function PosFeatures() {
  return (
    <section
      id="funcionalidades"
      className="scroll-mt-16 border-y border-border bg-section-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Funcionalidades"
          title="Todo lo que necesitas para vender sin estrés"
          description="Cada módulo está diseñado para que tu operación fluya sin interrupciones."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
