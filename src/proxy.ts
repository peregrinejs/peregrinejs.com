import type { NextRequest } from 'next/server'

import { NextResponse } from 'next/server'

import matchLocale from '@src/lib/matchLocale'
import shortcuts from '@src/lib/shortcuts'
import { getPagePath } from '@src/lib/site'

/**
 * Redirects URLs without a locale to the visitor's language.
 */
export default function proxy(request: NextRequest): NextResponse {
  const locale = matchLocale(request.headers.get('accept-language'))
  const url = request.nextUrl.clone()

  url.pathname = getPagePath(shortcuts[url.pathname] ?? url.pathname, locale)

  // Another visitor, or this one with other settings, can get another language.
  return NextResponse.redirect(url, {
    status: 307,
    headers: { 'Cache-Control': 'no-store', 'Vary': 'Accept-Language' },
  })
}

export const config = {
  // All URLs, except for files and those that start with a language, such as
  // `en` or `pt-BR`. It can't use `LOCALES`, because Next.js reads it without
  // running this file.
  matcher: '/((?![a-z]{2}(?:-[A-Za-z]+)?(?:/|$)|_next/|api/|.*\\.).*)',
}
