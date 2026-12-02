import { describe, expect, it } from 'vitest'
import type { PlaygroundSection } from '../content/types'
import {
  composeSandboxDocument,
  escapeScript,
  escapeStyle,
  isSandboxMessage,
} from './sandbox-document'

const section: PlaygroundSection = {
  type: 'playground',
  title: 'Test playground',
  instructions: '',
  html: '<p id="out">hi</p>',
  css: 'p { color: red; }',
  js: "console.log('hello');",
}

describe('escapeScript', () => {
  it('escapes closing script tags so user code cannot break out', () => {
    expect(escapeScript('</script>')).toBe('<\\/script>')
    expect(escapeScript('</SCRIPT>')).toBe('<\\/script>')
    expect(escapeScript("console.log('</script')")).toBe("console.log('<\\/script')")
  })

  it('leaves code without closing tags untouched', () => {
    expect(escapeScript('console.log("hi");')).toBe('console.log("hi");')
  })
})

describe('escapeStyle', () => {
  it('escapes a closing style tag in user CSS', () => {
    expect(escapeStyle('</style>')).toBe('<\\/style>')
  })
})

describe('composeSandboxDocument', () => {
  it('embeds the css, html, and js in one document', () => {
    const doc = composeSandboxDocument(section)
    expect(doc).toContain('<style>\np { color: red; }')
    expect(doc).toContain('<p id="out">hi</p>')
    expect(doc).toContain("console.log('hello');")
    expect(doc.startsWith('<!doctype html>')).toBe(true)
  })

  it('injects the console bootstrap before the user code', () => {
    const doc = composeSandboxDocument(section)
    const bootstrapPos = doc.indexOf('__codelearnSandbox')
    const userPos = doc.indexOf("console.log('hello');")
    expect(bootstrapPos).toBeGreaterThan(-1)
    expect(userPos).toBeGreaterThan(bootstrapPos)
  })

  it('escapes a closing script tag inside user code', () => {
    const doc = composeSandboxDocument({
      ...section,
      js: "const bad = '</script>'",
    })
    expect(doc).not.toContain("const bad = '</script>'")
    expect(doc).toContain("const bad = '<\\/script>'")
  })

  it('escapes a closing style tag inside user CSS', () => {
    const doc = composeSandboxDocument({
      ...section,
      css: 'p::after { content: "</style>"; }',
    })
    expect(doc).not.toContain('content: "</style>"')
    expect(doc).toContain('content: "<\\/style>"')
  })
})

describe('isSandboxMessage', () => {
  const fakeWindow = 'win' as unknown as MessageEventSource
  const otherWindow = 'other' as unknown as MessageEventSource
  const iframe = { contentWindow: fakeWindow } as unknown as HTMLIFrameElement
  const good = { __codelearnSandbox: true, level: 'log', text: 'hi' }

  it('accepts messages from the sandbox iframe with a valid level', () => {
    expect(isSandboxMessage(good, fakeWindow, iframe)).toBe(true)
  })

  it('rejects foreign data, levels, and sources', () => {
    expect(isSandboxMessage({ level: 'log' }, fakeWindow, iframe)).toBe(false)
    expect(isSandboxMessage({ __codelearnSandbox: true, level: 'nonsense', text: '' }, fakeWindow, iframe)).toBe(false)
    expect(isSandboxMessage(good, otherWindow, iframe)).toBe(false)
    expect(isSandboxMessage(good, null, iframe)).toBe(false)
    expect(isSandboxMessage(good, fakeWindow, null)).toBe(false)
    expect(
      isSandboxMessage({ __codelearnSandbox: true, level: 'log', text: 42 }, fakeWindow, iframe),
    ).toBe(false)
  })
})
