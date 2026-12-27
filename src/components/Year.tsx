'use client'

import type { JSX } from 'react'

import { useSyncExternalStore } from 'react'

export interface YearProps {
  /**
  The year in which the page was built.
  */
  buildYear: number
  /**
  Shows the number of years since this one instead of the year.
  */
  since?: number
}

const subscribe = () => () => {}

/**
The current year, which stays right when the page was built in an earlier one.
*/
const Year = ({ buildYear, since = 0 }: YearProps): JSX.Element => {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  )

  return <>{year - since}</>
}

export default Year
