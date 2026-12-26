import remarkTextr from 'remark-textr'
import typographicBase from 'typographic-base'

/**
 * Replaces characters such as straight quotes with typographic ones.
 */
export default function remarkTypography() {
  return remarkTextr({
    plugins: [typographicBase],
    options: { locale: 'en-us' },
  })
}
