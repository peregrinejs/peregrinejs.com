import type { JSX } from 'react'
const CurrentYear = (): JSX.Element => {
  return <>{new Date().getFullYear()}</>
}

export default CurrentYear
