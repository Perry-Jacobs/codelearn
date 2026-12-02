import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryState {
  error: Error | null
}

/** Last-resort UI so a render error does not leave a blank page. */
export class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Keep the details in the console for debugging; the UI stays friendly.
    console.error('CodeLearn render error', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children

    const homeHref = import.meta.env.BASE_URL || '/'

    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center px-4 py-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-300/80">
          Something went wrong
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
          This page could not be rendered.
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Your saved progress is safe. Reload the page to try again, or head back
          to the course list.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            Reload
          </button>
          <a
            href={homeHref}
            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.06]"
          >
            Back to courses
          </a>
        </div>
      </div>
    )
  }
}
