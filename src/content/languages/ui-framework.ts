import type { Language } from '../types'

/**
 * Placeholder card for the next track. The exact shape is still an open
 * product decision: a dedicated React track, or a framework-agnostic
 * "UI frameworks" track that covers the shared ideas before specialising.
 * Either way the card stays out of progress totals via `comingSoon`.
 */
export const uiFramework: Language = {
  id: 'ui-framework',
  name: 'UI frameworks',
  monogram: '⚛',
  category: 'web',
  tagline: 'From one-off DOM updates to components.',
  description:
    'You have hand-built the pattern: select, listen, update state, render. A UI framework organises that loop for you. The next track is being designed — likely React, or a framework-agnostic track that teaches components, state, and rendering once and maps them to several frameworks.',
  difficulty: 'Beginner',
  accent: '#38bdf8',
  comingSoon: true,
  lessons: [],
}
