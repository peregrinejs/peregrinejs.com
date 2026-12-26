# peregrinejs.com

The website and docs for Peregrine, built with [Next.js](https://nextjs.org)
and a few other things.

## Getting Started

Run the development server:

```bash
pnpm dev
```

## Docs Search

`pnpm build` also indexes the docs with [Pagefind](https://pagefind.app), into
`public/pagefind`. In `pnpm dev`, search uses the index of the last build, and
needs one build to work.
