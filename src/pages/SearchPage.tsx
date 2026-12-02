import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { languages } from '../content'
import { buildSearchIndex, searchLessons } from '../lib/search'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { cn } from '../lib/utils'

const index = buildSearchIndex(languages)

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function SearchPage() {
  useDocumentTitle('Search')
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') ?? ''
  const [input, setInput] = useState(urlQuery)
  const inputRef = useRef<HTMLInputElement>(null)

  // Results react to every keystroke; the ?q= parameter follows shortly
  // after (debounced, replace) so deep links keep working without spamming
  // the address bar mid-word. lastWritten tracks what this page has already
  // written to the URL so external navigations (back/forward, navbar search)
  // are adopted while our own writes are ignored.
  const [lastWritten, setLastWritten] = useState(urlQuery)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const next = input.trim()
      if (next === lastWritten) return
      setLastWritten(next)
      setSearchParams(next ? { q: next } : {}, { replace: true })
    }, 250)

    return () => window.clearTimeout(timeout)
  }, [input, lastWritten, setSearchParams])

  // Adopt URL changes this page did not write (browser back/forward,
  // navbar search).
  useEffect(() => {
    if (urlQuery === lastWritten) return
    setLastWritten(urlQuery)
    setInput(urlQuery)
  }, [urlQuery, lastWritten])

  useEffect(() => {
    // Autofocus only for bare /search visits; when the navbar navigates here
    // mid-typing, stealing focus would pull the user's keystrokes elsewhere.
    if (!urlQuery) inputRef.current?.focus()
    // Run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const query = input.trim()
  const results = useMemo(() => searchLessons(index, query), [query])

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const next = input.trim()
    setLastWritten(next)
    setSearchParams(next ? { q: next } : {}, { replace: true })
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300/80">
        Search
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
        Find a lesson.
      </h1>
      <p className="mt-2 text-sm leading-6 text-zinc-400">
        Search across every lesson title, summary, takeaway, and code example.
      </p>

      <form onSubmit={submit} role="search" className="mt-6">
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition focus-within:border-white/25">
          <span className="text-zinc-500">
            <SearchIcon />
          </span>
          <label htmlFor="lesson-search" className="sr-only">
            Search lessons
          </label>
          <input
            id="lesson-search"
            ref={inputRef}
            type="search"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Search lessons… e.g. flexbox, links, table"
            aria-label="Search lessons"
            className="w-full bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-600"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            Search
          </button>
        </div>
      </form>

      {query && (
        <p className="mt-5 text-xs text-zinc-500" role="status" aria-live="polite">
          {results.length === 0
            ? 'No lessons match your search.'
            : `${results.length} lesson${results.length === 1 ? '' : 's'} ${
                results.length === 1 ? 'matches' : 'match'
              } “${query}”.`}
        </p>
      )}

      <ul className="mt-4 space-y-3">
        {results.map((result) => (
          <li key={`${result.language.id}/${result.lesson.id}`}>
            <Link
              to={`/languages/${result.language.id}/lessons/${result.lesson.id}`}
              className="group block rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-white/20 hover:bg-white/[0.04] sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-[10px] font-bold"
                  style={{
                    color: result.language.accent,
                    borderColor: `${result.language.accent}40`,
                    backgroundColor: `${result.language.accent}14`,
                  }}
                  aria-hidden="true"
                >
                  {result.language.monogram}
                </span>
                <h2 className="text-[15px] font-semibold text-zinc-100">
                  {result.lesson.title}
                </h2>
                <span className="text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                  {result.language.name}
                </span>
              </div>
              <p
                className={cn(
                  'mt-2 text-sm leading-6 text-zinc-400',
                  result.snippet === result.lesson.summary && 'line-clamp-2',
                )}
              >
                {result.snippet}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {query && results.length === 0 && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <p className="text-sm font-medium text-zinc-300">Search tips</p>
          <ul className="mt-2 space-y-1.5 text-xs leading-6 text-zinc-500">
            <li>· Partial words work: “flex” finds the Flexbox lessons.</li>
            <li>· Multiple words must all appear somewhere in a lesson.</li>
            <li>· Search covers titles, summaries, takeaways, and code examples.</li>
          </ul>
        </div>
      )}
    </div>
  )
}
