import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { useId } from 'react'

import SiteLink from '@src/components/SiteLink'

export interface ResultProps {
  title: string
  url: string
  excerpt?: string
  /** Whether this is a heading within a page. */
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
    <SiteLink
      aria-describedby={excerpt ? `${id}-excerpt` : undefined}
      aria-labelledby={`${id}-title`}
      className={clsx(
        'flex min-h-11 flex-col justify-center py-2 pr-4 no-underline -outline-offset-2 hover:bg-gray4 focus:bg-gray4 sm:pr-5',
        heading ? 'pl-8 sm:pl-9' : 'pl-4 sm:pl-5',
      )}
      href={url}
      prefetch={false}
      onClick={onClick}
    >
      <span
        className={clsx(
          'font-bold',
          heading ? 'text-sm text-accent1' : 'text-gray1',
        )}
        id={`${id}-title`}
      >
        {title}
      </span>
      {excerpt ? (
        <span
          className="text-sm text-gray2 [&_mark]:bg-accent1/18 [&_mark]:font-bold [&_mark]:text-accent2"
          // Pagefind escapes the text of the page.
          dangerouslySetInnerHTML={{ __html: excerpt }}
          id={`${id}-excerpt`}
        />
      ) : null}
    </SiteLink>
  )
}

export default Result
