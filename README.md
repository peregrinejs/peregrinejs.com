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

1. Add it to `PUBLIC_LOCALES` in `src/Locale.ts`, e.g. `de` or `pt-BR`.
2. Run `pnpm extract`, and translate the files that it creates in
   `src/locales/<locale>`. They have the text of the components. Text without a
   translation is in English.
3. Translate the files in `src/content/en`, one at a time, into the same path in
   `src/content/<locale>`. Pages without a translation show the English text,
   and are left out of the sitemap.

The first part of a URL is its language. `src/proxy.ts` redirects URLs without
one to the language of the visitor's browser.

### Text in components

Put text in the macros of [Lingui](https://lingui.dev), such as `<Trans>`, and
run `pnpm extract` after changing it. CI fails if the catalogs are out of date.

Pages and layouts must call `initLingui` before they render anything. Client
components get translated text as props. Only the search has its own catalog,
because it needs plurals in the browser.

In `pnpm dev`, <http://localhost:3000/en-XA> shows English with accents. Text
without accents there is either in MDX or can't be translated yet.
