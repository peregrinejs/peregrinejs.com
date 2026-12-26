import { atom } from 'jotai'

// Keep in sync with the breakpoints in src/styles/theme.css.
export const media = {
  md: '(min-width: 640px)',
  lg: '(min-width: 1280px)',
}

const bpAtom = atom<keyof typeof media | null>(null)

export default bpAtom
