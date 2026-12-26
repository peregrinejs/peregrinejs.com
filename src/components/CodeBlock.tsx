import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'

import CheckmarkIcon from '@src/icons/CheckmarkIcon'
import CopyIcon from '@src/icons/CopyIcon'

export type CodeBlockProps = React.ComponentPropsWithoutRef<'pre'>

const ShikiCodeBlock = ({
  className,
  ...props
}: CodeBlockProps): JSX.Element => {
  const ref = useRef<HTMLPreElement>(null)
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

  const copy = async (): Promise<void> => {
    // `innerText` keeps the rendered line breaks
    // eslint-disable-next-line unicorn/prefer-dom-node-text-content
    const text = ref.current?.innerText ?? ''

    try {
      await navigator.clipboard.writeText(text.replace(/\n\n/g, '\n'))
      setCopies((count) => count + 1)
    } catch {
      alert('Browser does not support clipboard access')
    }
  }

  return (
    // The wrapper takes over the margins, and keeps the button in place when
    // the code scrolls sideways.
    <div className="group/code relative my-4">
      <pre
        // Lets keyboard users scroll the code sideways.
        tabIndex={0}
        {...props}
        ref={ref}
        className={clsx(className, 'my-0')}
      />
      <button
        aria-label="Copy code"
        className={clsx(
          'absolute top-[13px] right-[13px] size-[18px] text-[#aaa]',
          'group-hover/code:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-accent2',
          // Without hover, always show the button, cover the code behind it, and
          // enlarge its tap target.
          '[@media(hover:none)]:bg-(--shiki-color-background) [@media(hover:none)]:opacity-100 [@media(hover:none)]:shadow-[0_0_0_5px_var(--shiki-color-background)]',
          '[@media(hover:none)]:before:absolute [@media(hover:none)]:before:inset-[-13px]',
          copied ? 'cursor-default' : 'cursor-pointer opacity-0',
        )}
        type="button"
        onClick={() => void copy()}
      >
        {copied ? <CheckmarkIcon /> : <CopyIcon />}
      </button>
      <span className="sr-only" role="status">
        {copied ? 'Copied' : null}
      </span>
    </div>
  )
}

/**
 * Renders a `pre`, with a copy button if it is highlighted by Shiki.
 */
const CodeBlock = (props: CodeBlockProps): JSX.Element =>
  props.className?.split(' ').includes('shiki') ? (
    <ShikiCodeBlock {...props} />
  ) : (
    <pre tabIndex={0} {...props} />
  )

export default CodeBlock
