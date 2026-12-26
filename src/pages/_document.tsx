import type { JSX } from 'react'

import Document, { Head, Html, Main, NextScript } from 'next/document'

// Tailwind's `font-light`, `font-bold` and `font-black`.
const weights = [300, 700, 900]

class MyDocument extends Document {
  render(): JSX.Element {
    const query = `ital,wght@${weights
      .map((weight) => `0,${weight}`)
      .join(';')};${weights.map((weight) => `1,${weight}`).join(';')}`

    return (
      <Html lang="en">
        <Head>
          <link
            href={`https://fonts.googleapis.com/css2?family=Lato:${query}&display=optimal`}
            rel="stylesheet"
          />
          <link href="/peregrine.svg" rel="icon" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
