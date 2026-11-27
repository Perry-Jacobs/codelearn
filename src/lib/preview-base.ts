/**
 * Preview documents are rendered from `srcdoc`, so relative URLs would
 * otherwise resolve against the lesson route. A root-relative <base> makes
 * examples such as `images/photo.jpg` load from the site root in both the
 * dev server and production.
 */
export function withRootBase(code: string): string {
  if (/<base\b/i.test(code)) return code

  const base = '<base href="/" />'

  if (/<head[^>]*>/i.test(code)) {
    return code.replace(/<head[^>]*>/i, (match) => `${match}\n    ${base}`)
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
