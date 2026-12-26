import { atom } from 'jotai'

// Tailwind's `sm` and `xl` breakpoints.
export const media = {
  sm: '(min-width: 40rem)',
  xl: '(min-width: 80rem)',
}

const bpAtom = atom<keyof typeof media | null>(null)

export default bpAtom
