import { describe, expect, it } from 'vitest'
import { validateTagStructure } from './html-validation'

describe('validateTagStructure', () => {
  it('accepts well-formed markup', () => {
    const cases = [
      '<p>Hello</p>',
      '<!doctype html><html lang="en"><body><h1>Hi</h1></body></html>',
      '<ul><li>One</li><li>Two</li></ul>',
      '<img src="x.png" alt="X">',
      '<img src="x.png" alt="X" />',
      '<br>',
      '<div><span>text</span></div>',
      '<a href="https://example.com">Visit</a>',
      '<table><tr><td>Cell</td></tr></table>',
    ]

    for (const html of cases) {
      expect(validateTagStructure(html), html).toEqual({ ok: true })
    }
  })

  it('flags unclosed tags and lists them', () => {
    expect(validateTagStructure('<div><p>Hi')).toEqual({
      ok: false,
      message: 'These tags are not closed: <div>, <p>.',
    })
  })

  it('flags mismatched closing tags', () => {
    expect(validateTagStructure('<div><span>Hi</div></span>')).toEqual({
      ok: false,
      message: 'Closing tag </div> does not match <span>.',
    })
  })

  it('flags an unexpected closing tag', () => {
    expect(validateTagStructure('</p>')).toEqual({
      ok: false,
      message: 'Unexpected closing tag </p>.',
    })
  })

  it('flags a missing closing bracket', () => {
    expect(validateTagStructure('<div class="x')).toEqual({
      ok: false,
      message: 'The <div> tag is missing its closing >.',
    })
  })

  it('ignores less-than signs in text', () => {
    expect(validateTagStructure('<p>2 < 3 and 5 < 6</p>')).toEqual({ ok: true })
  })

  it('ignores greater-than signs inside quoted attributes', () => {
    expect(validateTagStructure('<a title="a > b">Link</a>')).toEqual({ ok: true })
  })

  it('accepts comments and hides markup inside them', () => {
    expect(validateTagStructure('<!-- <p>broken --> <p>Fine</p>')).toEqual({ ok: true })
  })

  it('flags an unterminated comment', () => {
    expect(validateTagStructure('<p>x</p><!-- oops')).toEqual({
      ok: false,
      message: 'An HTML comment is missing its closing -->.',
    })
  })

  it('accepts doctype and other markup declarations', () => {
    expect(validateTagStructure('<!doctype html><p>x</p>')).toEqual({ ok: true })
    expect(validateTagStructure('<!ENTITY x "y"><p>x</p>')).toEqual({ ok: true })
  })

  it('flags an unterminated markup declaration', () => {
    expect(validateTagStructure('<!doctype html')).toEqual({
      ok: false,
      message: 'A markup declaration is missing its closing >.',
    })
  })

  it('accepts raw text elements containing markup-looking content', () => {
    const cases = [
      '<style>p { color: red }</style>',
      '<style>p > div { content: "<b>" }</style>',
      '<textarea>Use <p> here</textarea>',
      '<title>My <b>page</title>',
      '<script>if (a < b) {}</script>',
    ]

    for (const html of cases) {
      expect(validateTagStructure(html), html).toEqual({ ok: true })
    }
  })

  it('flags an unclosed raw text element', () => {
    expect(validateTagStructure('<style>p { color: red }')).toEqual({
      ok: false,
      message: '<style> is not closed.',
    })
  })

  it('accepts void elements in any style and rejects their closing tags', () => {
    expect(validateTagStructure('<hr>')).toEqual({ ok: true })
    expect(validateTagStructure('<hr/>')).toEqual({ ok: true })
    expect(validateTagStructure('</br>')).toEqual({
      ok: false,
      message: '</br> is not valid because br is a void element and has no closing tag.',
    })
  })

  it('accepts self-closing SVG and MathML children', () => {
    expect(validateTagStructure('<svg><path d="M0 0" /></svg>')).toEqual({ ok: true })
    expect(validateTagStructure('<svg />')).toEqual({ ok: true })
    expect(validateTagStructure('<math><mi /></math>')).toEqual({ ok: true })
  })

  it('rejects closing tags with attributes', () => {
    expect(validateTagStructure('<div>x</div class="y">')).toEqual({
      ok: false,
      message: 'Closing tag </div> cannot have attributes.',
    })
  })

  it('rejects self-closing non-void elements', () => {
    expect(validateTagStructure('<div />')).toEqual({
      ok: false,
      message:
        '<div /> is not valid HTML. Only void elements can self-close; write <div></div> instead.',
    })
  })

  it('rejects block elements nested inside <p>', () => {
    expect(validateTagStructure('<p><div>x</div></p>')).toEqual({
      ok: false,
      message:
        '<div> cannot be nested inside <p>. Close the paragraph before opening it.',
    })
    expect(validateTagStructure('<p><h2>x</h2></p>')).toEqual({
      ok: false,
      message: '<h2> cannot be nested inside <p>. Close the paragraph before opening it.',
    })
  })

  it('allows inline elements inside <p>', () => {
    expect(validateTagStructure('<p><em>a</em><strong>b</strong></p>')).toEqual({
      ok: true,
    })
    expect(validateTagStructure('<p>Line<br>break</p>')).toEqual({ ok: true })
  })

  it('ignores stray "<" that is not a tag', () => {
    expect(validateTagStructure('< p > text')).toEqual({ ok: true })
    expect(validateTagStructure('x <3 y')).toEqual({ ok: true })
  })
})
