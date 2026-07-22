'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'

const faqs = [
  {
    question: '¿Necesito un computador costoso para usar el POS?',
    answer:
      'No. DynoPOS funciona en cualquier celular, tablet o PC que ya tengas. No necesitas invertir en equipos costosos para empezar a facturar.',
  },
  {
    question: '¿Qué pasa si se me va el internet?',
    answer:
      'DynoPOS está optimizado para guardar las ventas de forma local y sincronizar automáticamente cuando se restablezca la conexión. Nunca pierdes una venta por falta de internet.',
  },
  {
    question: '¿Cómo conecto mi impresora de tiquetes?',
    answer:
      'Es súper fácil. Somos compatibles con impresoras térmicas por USB, Bluetooth y Red. En Android puedes usar apps como RawBT para conectar tu impresora Bluetooth al instante.',
  },
  {
    question: '¿Tengo cláusula de permanencia?',
    answer:
      'Cero amarras. Pagas mes a mes y puedes cancelar cuando quieras, sin multas ni papeleos. Así de simple.',
  },
]

export default function PosFaq() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="border-y border-border bg-section-alt py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Preguntas frecuentes"
          description="Las dudas más comunes que nos llegan, respondidas прямо."
        />

        <div className="mx-auto mt-14 max-w-3xl space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card"
            >
              <button
                type="button"
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-medium transition-colors hover:text-primary"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === i ? 'max-h-40' : 'max-h-0'
                }`}
              >
                <p className="border-t border-border px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
