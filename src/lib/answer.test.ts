import { describe, expect, it } from 'vitest'
import { normalizeAnswer } from './answer'

describe('normalizeAnswer', () => {
  it('trims and lowercases', () => {
    expect(normalizeAnswer('  P ')).toBe('p')
    expect(normalizeAnswer('Hello World')).toBe('hello world')
  })

  it('collapses whitespace runs', () => {
    expect(normalizeAnswer('a \t b')).toBe('a b')
  })

  it('strips one wrapping angle bracket from each side', () => {
    expect(normalizeAnswer('<p>')).toBe('p')
    expect(normalizeAnswer('<p')).toBe('p')
    expect(normalizeAnswer('p>')).toBe('p')
    expect(normalizeAnswer('<P>')).toBe('p')
  })

  it('strips a trailing self-closing slash', () => {
    expect(normalizeAnswer('<li/>')).toBe('li')
    expect(normalizeAnswer('br /')).toBe('br')
  })

  it('does not strip meaningful internal characters', () => {
    expect(normalizeAnswer('</p>')).toBe('/p')
    expect(normalizeAnswer('a-b')).toBe('a-b')
    expect(normalizeAnswer('href="x"')).toBe('href="x"')
  })
})
