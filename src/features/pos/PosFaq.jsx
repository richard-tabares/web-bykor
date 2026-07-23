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
  // {
  //   question: '¿Qué pasa si se me va el internet?',
  //   answer:
  //     'DynoPOS está optimizado para guardar las ventas de forma local y sincronizar automáticamente cuando se restablezca la conexión. Nunca pierdes una venta por falta de internet.',
  // },
 
  {
    question: '¿Tengo cláusula de permanencia?',
    answer:
      'Cero cláusulas. Pagas mes a mes y puedes cancelar cuando quieras, sin multas ni papeleos. Así de simple.',
  },
  {
    question: '¿Qué métodos de pago aceptan para suscribirme a DynoPOS?',
    answer:
      'Recibimos pagos de forma fácil y segura mediante transferencias bancarias (Bancolombia) y tarjetas de crédito o débito. Tú eliges el medio que más te convenga.',
  },
  {
    question: '¿Hay algún costo oculto o cobran por la instalación inicial?',
    answer:
      'Ninguno. No cobramos tarifa de ingreso, ni costos raros de activación ni mantenimiento sorpresa. Pagas únicamente tu plan contratado y tienes acceso completo al sistema.',
  },
  {
    question: '¿Puedo usar mi lector de código de barras y cajón monedero actual?',
    answer:
      '¡Totalmente! DynoPOS es compatible con la inmensa mayoría de periféricos estándar del mercado. Si tienes dudas sobre un modelo en específico, te ayudamos a probarlo.',
  },
  {
    question: '¿Mis datos e historial de ventas están seguros?',
    answer:
      '100% seguros. Tu información se almacena en la nube con altos estándares de seguridad. Hacemos respaldos automáticos a diario para que nunca pierdas el historial de tu negocio ni tu inventario.',
  },
  {
    question: '¿Qué tipo de soporte técnico recibo si tengo un problema?',
    answer:
      'Nada de bots aburridos que no entienden. Te damos soporte directo por WhatsApp y asistencia remota cuando lo necesites para resolver cualquier duda o configuración de tus equipos al instante.',
  },
  {
    question: '¿Puedo manejar varios cajeros o empleados con permisos diferentes?',
    answer:
      'Sí. Puedes crear perfiles y roles con permisos personalizados para supervisores y cajeros. Así cuidas la seguridad de tu caja, evitas fugas de dinero y controlas qué puede ver o modificar cada empleado.',
  },
  {
    question: '¿Qué tan difícil es cargar mi inventario inicial de productos?',
    answer:
      'Es muy rápido. Puedes crear tus productos uno a uno con sus variantes (tallas, sabores, colores) directamente desde el sistema, o importar tu listado masivo desde un archivo de Excel para dejar tu negocio listo en minutos.',
  },
  {
    question: '¿Las actualizaciones del sistema tienen algún costo adicional?',
    answer:
      'Ninguno. Al ser un software en la nube, recibes todas las mejoras, nuevas funcionalidades y actualizaciones de seguridad de forma 100% gratuita y automática. Siempre tendrás acceso a la última versión de DynoPOS sin pagar un solo peso de más.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function PosFaq() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="border-y border-border bg-section-alt py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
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
