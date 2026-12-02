import type { Language, Lesson, Section } from '../content/types'

/**
 * Hand-rolled, dependency-free full-text search over the lesson content.
 *
 * The corpus is small (a few hundred KB of text), so an in-memory index built
 * once and searched per keystroke is plenty. Ranking is field-weighted: title
 * hits beat overview hits beat body hits. Multi-word queries require every
 * word to appear somewhere in the lesson. Words match by substring, so
 * "flex" finds "flexbox" and "flexible".
 */

export interface SearchEntry {
  language: Language
  lesson: Lesson
  /** Title text, weighted highest. */
  title: string
  /** Summary + objectives + takeaways, weighted middle. */
  overview: string
  /** Section body text and code, weighted lowest but snippet-sourced. */
  body: string
  /** All fields concatenated, used to require every word somewhere. */
  all: string
  sections: Section[]
}

export interface SearchResult {
  language: Language
  lesson: Lesson
  /** Relative relevance score for ordering. */
  score: number
  /** A short excerpt around the first body match, or the summary. */
  snippet: string
}

/** Words shorter than this are ignored in queries (e.g. "a"). */
const MIN_WORD_LENGTH = 2

/** Common words that carry no signal on their own. */
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'do', 'for', 'from', 'in',
  'is', 'it', 'its', 'of', 'on', 'or', 'that', 'the', 'this', 'to', 'was',
  'were', 'with', 'you', 'your',
])

/** Bonus applied when the field matches at all. */
const FIELD_BONUS = { title: 40, overview: 15, body: 5 } as const

/** Cap on the occurrence-count part of the score so one noisy word cannot dominate. */
const MAX_OCCURRENCE_SCORE = 20

/** Strip markup-marker characters and collapse whitespace. */
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_[\]()<>{}~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function sectionTexts(sections: Section[]): string[] {
  const texts: string[] = []
  for (const section of sections) {
    if (section.type === 'text' || section.type === 'callout') {
      texts.push(section.content)
    } else if (section.type === 'concept') {
      texts.push(section.title, section.content, section.code ?? '')
    } else if (section.type === 'list') {
      texts.push(section.title ?? '', section.items.join(' '))
    } else if (section.type === 'code') {
      texts.push(section.code, section.caption ?? '')
    } else if (section.type === 'practice') {
      texts.push(section.title, section.instructions, section.template)
    } else if (section.type === 'code-challenge') {
      texts.push(section.title, section.instructions, section.prompt, section.starterCode)
    } else if (section.type === 'playground') {
      texts.push(section.title, section.instructions, section.html, section.js)
    }
  }
  return texts
}

export function buildSearchIndex(languages: Language[]): SearchEntry[] {
  const entries: SearchEntry[] = []

  for (const language of languages) {
    if (language.comingSoon) continue
    for (const lesson of language.lessons) {
      const title = normalizeText(lesson.title)
      const overview = normalizeText(
        [lesson.summary, ...lesson.objectives, ...lesson.takeaways].join(' '),
      )
      const body = normalizeText(sectionTexts(lesson.sections).join(' '))

      entries.push({
        language,
        lesson,
        title,
        overview,
        body,
        all: `${title} ${overview} ${body}`,
        sections: lesson.sections,
      })
    }
  }

  return entries
}

/** Number of times `word` appears in `haystack`, or 0 when it does not. */
function occurrences(haystack: string, word: string): number {
  if (word.length < MIN_WORD_LENGTH) return 0
  return haystack.split(word).length - 1
}

/**
 * Score one field: every query word must appear (as a substring, so "flex"
 * matches "flexbox"); the score is the total occurrence count.
 */
function fieldScore(haystack: string, words: string[]): number {
  let score = 0
  for (const word of words) {
    const count = occurrences(haystack, word)
    if (count === 0) return 0
    score += count
  }
  return score
}

function buildSnippet(entry: SearchEntry, words: string[]): string {
  let best: { raw: string; position: number; score: number } | null = null

  for (const text of sectionTexts(entry.sections)) {
    const raw = text.replace(/\s+/g, ' ').trim()
    if (!raw) continue

    const lower = raw.toLowerCase()
    let position = -1
    let score = 0
    for (const word of words) {
      const found = lower.indexOf(word)
      if (found === -1) continue
      score += 1
      if (position === -1 || found < position) position = found
    }
    if (position === -1) continue
    if (!best || score > best.score) best = { raw, position, score }
  }

  if (!best) return entry.lesson.summary

  const start = Math.max(0, best.position - 40)
  const excerpt = best.raw.slice(start, start + 140)
  return `${start > 0 ? '…' : ''}${excerpt}${start + 140 < best.raw.length ? '…' : ''}`
}

/**
 * Search every lesson. Every query word must match somewhere in the lesson;
 * results are ordered by a weighted score. An empty or stop-word-only query
 * returns no results.
 */
export function searchLessons(index: SearchEntry[], query: string): SearchResult[] {
  const words = normalizeText(query)
    .split(' ')
    .filter((word) => word.length >= MIN_WORD_LENGTH && !STOP_WORDS.has(word))
  if (words.length === 0) return []

  const results: SearchResult[] = []

  for (const entry of index) {
    // Every word must appear somewhere in the lesson, but the words do not
    // have to share a field (a title word and a body word should still match).
    if (!words.every((word) => occurrences(entry.all, word) > 0)) continue

    const titleScore = fieldScore(entry.title, words)
    const overviewScore = fieldScore(entry.overview, words)
    const bodyScore = fieldScore(entry.body, words)
    const totalOccurrences = words.reduce(
      (sum, word) => sum + occurrences(entry.all, word),
      0,
    )

    const score =
      (titleScore > 0 ? FIELD_BONUS.title : 0) +
      (overviewScore > 0 ? FIELD_BONUS.overview : 0) +
      (bodyScore > 0 ? FIELD_BONUS.body : 0) +
      Math.min(MAX_OCCURRENCE_SCORE, totalOccurrences)

    results.push({
      language: entry.language,
      lesson: entry.lesson,
      score,
      snippet: buildSnippet(entry, words),
    })
  }

  return results.sort((a, b) => b.score - a.score)
}
