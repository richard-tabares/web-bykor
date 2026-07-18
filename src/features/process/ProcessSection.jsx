'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { Icon } from '@/components/Icon'
import { contentService } from '@/lib/data/content-service'

const steps = contentService.getProcessSteps()

export default function ProcessSection() {
  return (
    <section
      id="proceso"
      className="scroll-mt-16 border-y border-border bg-section-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Proceso"
          title="Sin vueltas y sin rodeos, en 3 pasos"
          description="Olvídate de la jerga técnica aburrida y las reuniones infinitas. Nos enfocamos en llevar tu idea al mundo real de la forma más rápida y eficiente posible"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <div className="flex items-center gap-4">
                <span className="font-display text-4xl font-bold text-accent">
                  0{step.step}
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon name={step.icon} className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
