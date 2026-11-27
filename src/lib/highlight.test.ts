import { describe, expect, it } from 'vitest'
import { highlightCode } from './highlight'

describe('highlightCode', () => {
  it('highlights HTML through the xml language', () => {
    const result = highlightCode('<p class="note">Hi</p>', 'html')
    expect(result).toContain('hljs-tag')
    expect(result).toContain('hljs-name')
  })

  it('highlights CSS', () => {
    const result = highlightCode('p { color: red; }', 'css')
    expect(result).toContain('hljs-selector-tag')
  })

  it('escapes unsupported languages instead of highlighting', () => {
    const result = highlightCode('<p>Hi</p>', 'python')
    expect(result).toBe('&lt;p&gt;Hi&lt;/p&gt;')
    expect(result).not.toContain('hljs-')
  })

  it('escapes special characters in the fallback', () => {
    expect(highlightCode('a & b < c', 'text')).toBe('a &amp; b &lt; c')
  })
})
