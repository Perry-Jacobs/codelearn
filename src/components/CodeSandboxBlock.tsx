import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import type { PlaygroundSection } from '../content/types'
import {
  composeSandboxDocument,
  isSandboxMessage,
  type SandboxMessage,
} from '../lib/sandbox-document'
import { cn } from '../lib/utils'

const MonacoCodeEditor = lazy(() =>
  import('./MonacoCodeEditor').then((module) => ({
    default: module.MonacoCodeEditor,
  })),
)

type EditorTab = 'html' | 'css' | 'js'
type PreviewTab = 'page' | 'console'

const TAB_LABELS: Record<EditorTab, string> = {
  html: 'HTML',
  css: 'CSS',
  js: 'JS',
}

const PREVIEW_DELAY = 500

const TAB_BUTTON =
  'rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition'

export function CodeSandboxBlock({
  section,
  accent,
  active,
}: {
  section: PlaygroundSection
  accent: string
  active: boolean
}) {
  const [html, setHtml] = useState(section.html)
  const [css, setCss] = useState(section.css)
  const [js, setJs] = useState(section.js)
  const [editorTab, setEditorTab] = useState<EditorTab>(() =>
    section.js.trim() ? 'js' : section.html.trim() ? 'html' : 'css',
  )
  // Lessons without visible HTML (console-focused ones) start on the Console
  // tab, since an empty white Page tab teaches nothing.
  const [previewTab, setPreviewTab] = useState<PreviewTab>(() =>
    section.html.trim() ? 'page' : 'console',
  )
  const [previewDoc, setPreviewDoc] = useState(() => composeSandboxDocument(section))
  const [logs, setLogs] = useState<SandboxMessage[]>([])
  const [unreadErrors, setUnreadErrors] = useState(0)
  const [edited, setEdited] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const previewDocRef = useRef(previewDoc)
  const headingId = useId()

  // The user code only loads while its chapter is active. Recompose only when
  // the content actually changed, so mounting a chapter never reloads an
  // already-correct preview.
  useEffect(() => {
    if (!active) return

    const timeout = window.setTimeout(() => {
      const next = composeSandboxDocument({ ...section, html, css, js })
      if (next === previewDocRef.current) return
      previewDocRef.current = next
      setPreviewDoc(next)
      // A reload starts a fresh console; clearing outside the updater keeps the
      // updater pure (StrictMode invokes updaters twice in development).
      setLogs([])
      setUnreadErrors(0)
    }, PREVIEW_DELAY)

    return () => window.clearTimeout(timeout)
    // section is intentionally excluded: it never changes for a given block.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, html, css, js])

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (!isSandboxMessage(event.data, event.source, iframeRef.current)) return
      const message: SandboxMessage = {
        level: event.data.level,
        text: String(event.data.text),
      }
      setLogs((current) => [...current.slice(-199), message])
      if (message.level === 'error' && previewTab !== 'console') {
        setUnreadErrors((count) => count + 1)
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [previewTab])

  function update(setter: (next: string) => void) {
    return (next: string) => {
      setEdited(true)
      setter(next)
    }
  }

  function reset() {
    setHtml(section.html)
    setCss(section.css)
    setJs(section.js)
    setEdited(false)
    setLogs([])
    setUnreadErrors(0)
    const next = composeSandboxDocument(section)
    previewDocRef.current = next
    setPreviewDoc(next)
  }

  const editorCode = editorTab === 'html' ? html : editorTab === 'css' ? css : js

  return (
    <section
      className="rounded-2xl border p-5 sm:p-6"
      style={{
        borderColor: `${accent}33`,
        backgroundColor: `${accent}08`,
      }}
      aria-labelledby={headingId}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: accent }}
          >
            Try it live
          </p>
          <h3 id={headingId} className="mt-1 text-base font-semibold text-zinc-100">
            {section.title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-zinc-400">{section.instructions}</p>
        </div>
        {edited && (
          <button
            type="button"
            onClick={reset}
            className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500 transition hover:border-white/20 hover:text-zinc-200"
          >
            Reset
          </button>
        )}
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {/* Editors */}
        <div className="overflow-hidden rounded-lg border border-white/10 bg-zinc-950">
          <div className="flex items-center gap-1 border-b border-white/10 bg-zinc-950/80 px-2 py-1.5">
            {(['js', 'html', 'css'] as EditorTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setEditorTab(tab)}
                aria-pressed={editorTab === tab}
                className={cn(
                  TAB_BUTTON,
                  editorTab === tab
                    ? 'border-white/25 bg-white/[0.08] text-zinc-100'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300',
                )}
              >
                {TAB_LABELS[tab]}
              </button>
            ))}
            <span className="ml-auto pr-1 font-mono text-[9px] uppercase tracking-wider text-zinc-600">
              {edited ? 'Edited' : 'Starter'}
            </span>
          </div>
          {active ? (
            <Suspense
              fallback={
                <div className="flex h-[240px] items-center justify-center text-xs text-zinc-500">
                  Loading editor…
                </div>
              }
            >
              <MonacoCodeEditor
                key={editorTab}
                value={editorCode}
                onChange={update(editorTab === 'html' ? setHtml : editorTab === 'css' ? setCss : setJs)}
                height="240px"
                language={editorTab === 'js' ? 'javascript' : editorTab}
              />
            </Suspense>
          ) : (
            <div className="flex h-[240px] items-center justify-center text-xs text-zinc-500">
              Open this chapter to load the editor.
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="overflow-hidden rounded-lg border border-white/10">
          <div className="flex items-center justify-between border-b border-white/10 bg-zinc-950/80 px-3 py-1.5">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setPreviewTab('page')
                  setUnreadErrors(0)
                }}
                aria-pressed={previewTab === 'page'}
                className={cn(
                  TAB_BUTTON,
                  previewTab === 'page'
                    ? 'border-white/25 bg-white/[0.08] text-zinc-100'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300',
                )}
              >
                Page
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreviewTab('console')
                  setUnreadErrors(0)
                }}
                aria-pressed={previewTab === 'console'}
                className={cn(
                  TAB_BUTTON,
                  previewTab === 'console'
                    ? 'border-white/25 bg-white/[0.08] text-zinc-100'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300',
                )}
              >
                Console
                {unreadErrors > 0 && (
                  <span
                    className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-rose-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-600">
              Live · sandboxed
            </span>
          </div>

          <div
            className={cn('h-[283px]', previewTab === 'page' ? 'block' : 'hidden')}
          >
            {active ? (
              <iframe
                ref={iframeRef}
                title={`${section.title} preview`}
                srcDoc={previewDoc}
                sandbox="allow-scripts"
                referrerPolicy="no-referrer"
                className="h-full w-full border-0 bg-white"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-zinc-950 text-xs text-zinc-500">
                Open this chapter to run the preview.
              </div>
            )}
          </div>

          <div
            className={cn(
              'h-[283px] overflow-auto bg-zinc-950 p-3 font-mono text-xs leading-5',
              previewTab === 'console' ? 'block' : 'hidden',
            )}
            role="log"
            aria-label="Sandbox console output"
          >
            {logs.length === 0 ? (
              <p className="text-zinc-600">
                Output from console.log appears here. Edit the code and the page
                reloads.
              </p>
            ) : (
              logs.map((message, index) => (
                <p
                  key={index}
                  className={cn(
                    'whitespace-pre-wrap break-words',
                    message.level === 'error'
                      ? 'text-rose-300'
                      : message.level === 'warn'
                        ? 'text-amber-300'
                        : 'text-zinc-300',
                  )}
                >
                  <span className="mr-1.5 text-zinc-600">›</span>
                  {message.text}
                </p>
              ))
            )}
          </div>
        </div>
      </div>

      <p className="mt-2 text-[11px] leading-5 text-zinc-500">
        This is a real page running in a locked-down frame: your JavaScript
        executes, but the sandbox cannot touch this site, your data, or other
        pages.
      </p>
    </section>
  )
}
