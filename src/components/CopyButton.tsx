'use client'

import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { useEffect, useState } from 'react'

import CheckmarkIcon from '@src/icons/CheckmarkIcon'
import CopyIcon from '@src/icons/CopyIcon'

export interface CopyButtonProps {
  labels: Record<'copy' | 'copied' | 'failed', string>
}

/**
 * Copies the text of the element before it.
 */
const CopyButton = ({ labels }: CopyButtonProps): JSX.Element => {
  // Counts the copies since the last reset, so that copying again restarts the
  // timer.
  const [copies, setCopies] = useState(0)
  const copied = copies > 0

  useEffect(() => {
    if (copies === 0) {
      return
    }

    const timeout = window.setTimeout(() => {
      setCopies(0)
    }, 1000)

    return () => {
      window.clearTimeout(timeout)
    }
  }, [copies])

  const copy = async (
    event: React.MouseEvent<HTMLButtonElement>,
  ): Promise<void> => {
    const code = event.currentTarget.previousElementSibling as HTMLElement
    // `innerText` keeps the rendered line breaks
    // eslint-disable-next-line unicorn/prefer-dom-node-text-content
    const text = code.innerText

    try {
      await navigator.clipboard.writeText(text.replace(/\n\n/g, '\n'))
      setCopies((count) => count + 1)
    } catch {
      alert(labels.failed)
    }
  }

  return (
    <>
      <button
        aria-label={labels.copy}
        className={clsx(
          'absolute top-[13px] right-[13px] size-[18px] text-[#aaa]',
          'group-hover/code:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-accent2',
          // Without hover, always show the button, cover the code behind it, and
          // enlarge its tap target.
          '[@media(hover:none)]:bg-(--shiki-background) [@media(hover:none)]:opacity-100 [@media(hover:none)]:shadow-[0_0_0_5px_var(--shiki-background)]',
          '[@media(hover:none)]:before:absolute [@media(hover:none)]:before:inset-[-13px]',
          copied ? 'cursor-default' : 'cursor-pointer opacity-0',
        )}
        type="button"
        onClick={(event) => void copy(event)}
      >
        {copied ? <CheckmarkIcon /> : <CopyIcon />}
      </button>
      <span className="sr-only" role="status">
        {copied ? labels.copied : null}
      </span>
    </>
  )
}

export default CopyButton
