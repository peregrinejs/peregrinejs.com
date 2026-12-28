import type { JSX } from 'react'
import type React from 'react'

import { useLingui } from '@lingui/react/macro'
import clsx from 'clsx'

import { MAIN_ID } from '@src/components/SkipLink'

import type { TitleBoxProps } from './TitleBox'

import TitleBox from './TitleBox'

export interface MainProps extends Pick<TitleBoxProps, 'titles'> {
  children: React.ReactNode
}

/*
 * Stops linked headings and focused elements below the sticky title, which is
 * taller where longer titles wrap (up to about 48rem). Update these with the
 * size of the title.
 */
const titleHeight = clsx(
  '[--title-height:0rem] sm:[--title-height:7.5rem] min-[50rem]:[--title-height:5.25rem] xl:[--title-height:6rem]',
  '[&_:is(h1,h2,h3,h4,h5,h6)[id]]:scroll-mt-(--title-height)',
  '[&>:not(:first-child)_:is(a,button,pre)]:scroll-mt-(--title-height) [&>a]:scroll-mt-(--title-height)',
)

const Main = ({ children, titles }: MainProps): JSX.Element => {
  const { t } = useLingui()

  return (
    <main
      className={clsx(
        'max-w-[1140px] min-w-0 outline-none *:nth-2:mt-0',
        titleHeight,
      )}
      id={MAIN_ID}
      tabIndex={-1}
    >
      <TitleBox platformLabel={t`Platform`} titles={titles} />
      {children}
    </main>
  )
}

export default Main
