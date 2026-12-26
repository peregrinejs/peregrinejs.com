import type { JSX } from 'react'

import Year from './Year'

const CurrentYear = (): JSX.Element => (
  <Year buildYear={new Date().getFullYear()} />
)

export default CurrentYear
