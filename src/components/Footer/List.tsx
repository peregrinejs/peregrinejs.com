import type { JSX } from 'react'
import type React from 'react'

export interface ListProps {
  children: React.ReactNode
}

const List = ({ children }: ListProps): JSX.Element => (
  <ul className="m-0 list-none p-0">{children}</ul>
)

export default List
