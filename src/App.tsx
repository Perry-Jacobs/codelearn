import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Layout } from './components/Layout'
import { ScrollToTop } from './components/ScrollToTop'
import { ProgressProvider } from './context/ProgressContext'
import { Home } from './pages/Home'
import { LanguagePage } from './pages/LanguagePage'
import { LessonPage } from './pages/LessonPage'
import { NotFound } from './pages/NotFound'
import { ProgressPage } from './pages/ProgressPage'

// The search index is only needed on its own route; loading it lazily keeps the
// landing page's initial JavaScript smaller.
const SearchPage = lazy(() =>
  import('./pages/SearchPage').then((module) => ({ default: module.SearchPage })),
)

function RouteFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-zinc-500" role="status">
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/languages/:languageId" element={<LanguagePage />} />
                <Route
                  path="/languages/:languageId/lessons/:lessonId"
                  element={<LessonPage />}
                />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </BrowserRouter>
    </ProgressProvider>
  )
}
