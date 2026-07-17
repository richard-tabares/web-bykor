'use client'

import { create } from 'zustand'

const emptyForm = { name: '', email: '', message: '' }

export const useContactStore = create((set, get) => ({
  form: { ...emptyForm },
  status: 'idle',
  setField: (field, value) =>
    set((state) => ({ form: { ...state.form, [field]: value } })),
  submit: async () => {
    set({ status: 'submitting' })
    const { form } = get()
    console.log('Contact submission:', form)
    await new Promise((resolve) => setTimeout(resolve, 700))
    set({ status: 'success' })
  },
  reset: () => set({ form: { ...emptyForm }, status: 'idle' }),
}))
