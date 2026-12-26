import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

export interface SectionProps {
  className?: string
  children: React.ReactNode
}

const Section = ({ className, children }: SectionProps): JSX.Element => (
  <section className={clsx('px-5 xl:mx-auto xl:max-w-[90vw]', className)}>
    {children}
  </section>
)

export default Section
