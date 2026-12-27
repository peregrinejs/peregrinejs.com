import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { useId } from 'react'

import SiteLink from '@src/components/SiteLink'

export interface ResultProps {
  title: string
  url: string
  excerpt?: string
  /**
  Whether this is a heading within a page.
  */
  heading?: boolean
  onClick: React.MouseEventHandler<HTMLAnchorElement>
}

const Result = ({
  title,
  url,
  excerpt,
  heading = false,
  onClick,
}: ResultProps): JSX.Element => {
  const id = useId()

  return (
    <div
      className={clsx(
        'relative flex min-h-11 flex-col items-start justify-center py-2 pr-4 focus-within:bg-accent1/18 hover:bg-gray5 focus-within:hover:bg-accent1/18 sm:pr-5',
        heading ? 'pl-4' : 'pl-4 sm:pl-5',
      )}
    >
      {/* Covers the excerpt too, without making it part of the link's name. */}
      <SiteLink
        aria-describedby={excerpt ? id : undefined}
        className={clsx(
          'font-bold no-underline outline-none after:absolute after:inset-0 focus:after:border-l-3 focus:after:border-accent1',
          heading ? 'text-sm' : 'text-gray1',
        )}
        href={url}
        prefetch={false}
        onClick={onClick}
      >
        {title}
      </SiteLink>
      {excerpt ? (
        <span
          className="line-clamp-2 text-sm leading-normal [&_mark]:bg-transparent [&_mark]:font-bold [&_mark]:text-accent2"
          // Pagefind escapes the text of the page.
          dangerouslySetInnerHTML={{ __html: excerpt }}
          id={id}
        />
      ) : null}
    </div>
  )
}

export default Result
