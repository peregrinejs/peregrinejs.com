import type { JSX } from 'react'

import Year from './Year'

export interface YearsAgoProps {
  from: number
}

const YearsAgo = ({ from }: YearsAgoProps): JSX.Element => (
  <Year buildYear={new Date().getFullYear()} since={from} />
)

export default YearsAgo
