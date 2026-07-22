'use client'

import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Smartphone, Monitor } from 'lucide-react'

export default function PosHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              SISTEMA DE PUNTO DE VENTA EN LA NUBE
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-balance font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              La forma más rápida de facturar, controlar inventario y vender más{' '}
              <span className="text-primary">sin enredarte.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              Olvídate de los cuadernos, las hojas de Excel desactualizadas y las
              cajas registradoras lentas. Controla todo tu negocio desde el celular,
              tablet o computador, estés donde estés.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="/#contacto"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Probar Demo Gratis 🚀
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#precios"
                className="inline-flex items-center justify-center rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary"
              >
                Ver Planes y Precios 💵
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative hidden md:block"
          >
            <div className="relative mx-auto aspect-[4/3] max-w-md rounded-2xl border border-border bg-card p-4 shadow-2xl shadow-primary/5">
              <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>DynoPOS v2.0</span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
                  En línea
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="text-xs text-muted-foreground">Venta actual</p>
                    <p className="mt-1 font-display text-lg font-bold text-primary">
                      $45.900
                    </p>
                    <p className="text-xs text-muted-foreground">3 items · Efectivo</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="text-xs text-muted-foreground">Ventas hoy</p>
                    <p className="mt-1 font-display text-lg font-bold">$2.340.000</p>
                    <p className="text-xs text-green-400">+12% vs ayer</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="text-xs text-muted-foreground">Órdenes</p>
                    <p className="mt-1 font-display text-lg font-bold">2</p>
                    <p className="text-xs text-yellow-400">En espera</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="text-xs text-muted-foreground">Stock crítico</p>
                    <p className="mt-1 font-display text-lg font-bold text-red-400">
                      4
                    </p>
                    <p className="text-xs text-muted-foreground">Productos</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-1">
                <Smartphone className="h-3 w-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">
                  Multi-dispositivo
                </span>
                <span className="mx-2 text-muted-foreground">·</span>
                <Monitor className="h-3 w-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">Sincronizado</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
