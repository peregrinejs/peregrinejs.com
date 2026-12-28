# peregrinejs.com

The website and docs for Peregrine, built with [Next.js](https://nextjs.org) and
a few other things.

## Getting Started

Run the development server:

```bash
pnpm dev
```

## Docs Search

`pnpm build` also indexes the docs with [Pagefind](https://pagefind.app), into
`public/pagefind`. In `pnpm dev`, search uses the index of the last build, and
needs one build to work.

## Languages

To add a language:

1. Add it to `LOCALES` in `src/Locale.ts`, e.g. `de` or `pt-BR`.
2. Translate the files in `src/content/en`, one at a time, into the same path in
   `src/content/<locale>`. Pages without a translation show the English text,
   and are left out of the sitemap.

The first part of a URL is its language. `src/proxy.ts` redirects URLs without
one to the language of the visitor's browser.
