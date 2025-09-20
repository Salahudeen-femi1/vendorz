'use client'

import { create } from "zustand"

interface FormData {
  name?: string
  age?: string
  email?: string
  registration_number?: string
  other_business_name?: string
  business_registered?: "yes" | "no"
  logo_file?: File | null
  cac_file?: File | null
  business_modes?: string[]
  business_years?:string
  corporate_account?: "yes" | 'no'
  registration_documents?: string[]
  platforms?: string[]
  selling_platforms?: string[]
  website?: "yes" | "no"
  website_list?: string[]
  review?: "yes" | 'no'
  review_options?:string
  short_medium?:string[]
}

interface FormState {
  step: number
  formData: FormData
  nextStep: () => void
  prevStep: () => void
  updateForm: (data: Partial<FormData>) => void
}

export const useFormStore = create<FormState>((set) => ({
  step: 1,
  formData: {},
  nextStep: () => set((state) => ({ step: state.step + 1 })),
  prevStep: () => set((state) => ({ step: state.step - 1 })),
  updateForm: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),
}))
