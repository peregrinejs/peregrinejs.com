import { Lato } from 'next/font/google'

// The weights are Tailwind's `font-light`, `font-bold` and `font-black`; no
// text uses the default 400. The italic is a separate call because `preload`
// applies to a whole call, and only a few pages have italic text. `fonts.css`
// has the fallback, since the generated one has the same width for every weight.
const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '700', '900'],
  adjustFontFallback: false,
  variable: '--font-lato',
})

const latoItalic = Lato({
  subsets: ['latin'],
  weight: '300',
  style: 'italic',
  preload: false,
  adjustFontFallback: false,
  variable: '--font-lato-italic',
})

/** Sets the variables that `theme.css` and `base.css` use. */
// eslint-disable-next-line import/prefer-default-export
export const fontVariables = `${lato.variable} ${latoItalic.variable}`
