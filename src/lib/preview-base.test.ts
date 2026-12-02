import { describe, expect, it } from 'vitest'
import { withRootBase } from './preview-base'

describe('withRootBase', () => {
  it('injects a base tag after a doctype, keeping it first', () => {
    const result = withRootBase('<!doctype html>\n<html><body><p>x</p></body></html>')
    expect(result.startsWith('<!doctype html>')).toBe(true)
    expect(result).toContain('<base href="/" />')
  })

  it('injects a base tag into an existing head', () => {
    const result = withRootBase('<html><head><title>t</title></head></html>')
    const baseIndex = result.indexOf('<base href="/" />')
    expect(baseIndex).toBeGreaterThan(result.indexOf('<head>'))
    expect(baseIndex).toBeLessThan(result.indexOf('<title>'))
  })

  it('does not mistake <header> for <head>', () => {
    const code = '<header>Site</header><p>x</p>'
    expect(withRootBase(code)).toBe('<base href="/" />\n' + code)
  })

  it('prepends a base tag to fragments without one', () => {
    expect(withRootBase('<p>Hello</p>')).toBe('<base href="/" />\n<p>Hello</p>')
  })

  it('leaves code that already has a base tag alone', () => {
    const code = '<base href="/x/"><p>y</p>'
    expect(withRootBase(code)).toBe(code)
  })

  it('is case-insensitive about doctype and base', () => {
    expect(withRootBase('<!DOCTYPE html><p>x</p>').startsWith('<!DOCTYPE html>')).toBe(
      true,
    )
    expect(withRootBase('<BASE HREF="/x/"><p>y</p>')).toBe('<BASE HREF="/x/"><p>y</p>')
  })
})
