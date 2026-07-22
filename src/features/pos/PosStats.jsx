'use client'

import { motion } from 'framer-motion'
import { Zap, Smartphone, Cloud, Printer } from 'lucide-react'

const stats = [
  {
    icon: Zap,
    value: '⚡ 0.5s',
    label: 'Tiempo promedio por facturación',
  },
  {
    icon: Smartphone,
    value: '📱 100% Multi-dispositivo',
    label: 'Android, iOS, Windows, Mac',
  },
  {
    icon: Cloud,
    value: '🌐 100% En la nube',
    label: 'Tus datos e inventario siempre seguros',
  },
  {
    icon: Printer,
    value: '🖨️ Hardware Compatible',
    label: 'Impresoras térmicas (USB/BT), lectores y cajones',
  },
]

export default function PosStats() {
  return (
    <section className="border-y border-border bg-section-alt py-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <stat.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
