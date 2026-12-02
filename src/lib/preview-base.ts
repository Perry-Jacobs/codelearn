/**
 * Preview documents are rendered from `srcdoc`, so relative URLs would
 * otherwise resolve against the lesson route. A base tag pointing at the
 * deployed app root makes examples such as `images/photo.jpg` load from the
 * site root in both the dev server and production, including subpath deploys.
 */
export function withRootBase(code: string): string {
  if (/<base\b/i.test(code)) return code

  const baseUrl = import.meta.env.BASE_URL || '/'
  const base = `<base href="${baseUrl}" />`

  const head = /<head\b[^>]*>/i.exec(code)
  if (head?.index !== undefined) {
    const insertAt = head.index + head[0].length
    return `${code.slice(0, insertAt)}\n    ${base}${code.slice(insertAt)}`
  }

  // A document with <html> but no <head> would otherwise get a base before
  // <html>, which is invalid. Add the implied head in the right place.
  const html = /<html[^>]*>/i.exec(code)
  if (html?.index !== undefined) {
    const insertAt = html.index + html[0].length
    return `${code.slice(0, insertAt)}\n  <head>${base}</head>${code.slice(insertAt)}`
  }

  // Keep the base tag after an optional doctype so the document never falls
  // back to quirks mode.
  const doctype = /\s*<!doctype\s+html\s*>/i.exec(code)
  if (doctype?.index !== undefined) {
    const insertAt = doctype.index + doctype[0].length
    return `${code.slice(0, insertAt)}\n${base}${code.slice(insertAt)}`
  }

  return `${base}\n${code}`
}
