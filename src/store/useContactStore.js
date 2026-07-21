'use client'

import { create } from 'zustand'

const emptyForm = { name: '', email: '', phone: '', message: '' }

export const useContactStore = create((set, get) => ({
  form: { ...emptyForm },
  status: 'idle',
  setField: (field, value) =>
    set((state) => ({ form: { ...state.form, [field]: value } })),
  submit: async () => {
    set({ status: 'submitting' })
    const { form } = get()
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Error al enviar')
      set({ status: 'success' })
    } catch {
      set({ status: 'error' })
    }
  },
  reset: () => set({ form: { ...emptyForm }, status: 'idle' }),
}))
