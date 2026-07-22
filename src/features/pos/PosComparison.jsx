'use client'

import { motion } from 'framer-motion'
import { XCircle, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'

const problems = [
  'Perder ventas porque la caja se demora o se traba.',
  'No saber exactamente cuánto stock queda en bodega.',
  'Cuadres de caja al final del día que no coinciden.',
  'Estar amarrado al local para saber cuánto se vendió.',
]

const solutions = [
  'Facturas en segundos con cobro rápido y pedidos en espera.',
  'Inventario automatizado que se descuenta en tiempo real.',
  'Reportes automáticos y arqueos ciegos sin perder horas contando billetes.',
  'Panel de control en vivo accesible desde tu celular donde estés.',
]

export default function PosComparison() {
  return (
    <section id="comparativa" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Antes vs. Ahora"
          title="¿Sigues perdiendo tiempo y plata?"
          description="Comparamos el día a día de un negocio tradicional contra uno que usa DynoPOS."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-border bg-card p-6 md:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-400/10 text-red-400">
                <XCircle className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold">
                El problema actual
              </h3>
            </div>
            <ul className="space-y-4">
              {problems.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-xl border border-primary/20 bg-card p-6 md:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold">Con DynoPOS</h3>
            </div>
            <ul className="space-y-4">
              {solutions.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
