import { describe, expect, it } from 'vitest'
import { languages } from '../content'
import type { Lesson, Language } from '../content/types'
import { buildSearchIndex, searchLessons } from './search'

function makeLanguage(id: string, lessons: Lesson[], comingSoon = false): Language {
  return {
    id,
    name: id,
    monogram: id.toUpperCase(),
    category: 'web',
    tagline: '',
    description: '',
    difficulty: 'Beginner',
    accent: '#38bdf8',
    lessons,
    comingSoon,
  }
}

function makeLesson(overrides: Partial<Lesson>): Lesson {
  return {
    id: 'lesson',
    title: 'A lesson',
    summary: 'A summary',
    minutes: 5,
    objectives: [],
    sections: [],
    takeaways: [],
    quiz: [],
    ...overrides,
  }
}

const index = buildSearchIndex(languages)

describe('buildSearchIndex', () => {
  it('indexes every lesson of every available language', () => {
    const expected = languages
      .filter((language) => !language.comingSoon)
      .reduce((sum, language) => sum + language.lessons.length, 0)
    expect(index.length).toBe(expected)
    expect(index.length).toBeGreaterThan(30)
  })

  it('skips coming-soon languages', () => {
    const local = buildSearchIndex([
      makeLanguage('html', [makeLesson({})]),
      makeLanguage('js', [], true),
    ])
    expect(local.length).toBe(1)
  })
})

describe('searchLessons', () => {
  it('finds lessons by title with title matches ranked first', () => {
    const results = searchLessons(index, 'flexbox')
    expect(results.length).toBeGreaterThan(0)
    expect(results[0]!.lesson.title.toLowerCase()).toContain('flexbox')

    const scores = results.map((result) => result.score)
    expect([...scores].sort((a, b) => b - a)).toEqual(scores)
  })

  it('matches partial words', () => {
    const results = searchLessons(index, 'flex')
    const titles = results.map((result) => result.lesson.title.toLowerCase())
    expect(titles.some((title) => title.includes('flexbox'))).toBe(true)
  })

  it('finds content that is not in the title', () => {
    const results = searchLessons(index, 'viewport meta')
    expect(results.length).toBeGreaterThan(0)
    expect(results[0]!.snippet).not.toBe('')
  })

  it('requires every word to appear in the lesson', () => {
    // "flexbox grid" should not return a lesson that only mentions flexbox.
    const flexboxOnly = searchLessons(index, 'flexbox').map((r) => r.lesson.id)
    const both = searchLessons(index, 'flexbox grid').map((r) => r.lesson.id)
    expect(both.length).toBeLessThan(flexboxOnly.length)
    for (const id of both) expect(flexboxOnly).toContain(id)
  })

  it('returns nothing for empty, short, or nonsense queries', () => {
    expect(searchLessons(index, '')).toEqual([])
    expect(searchLessons(index, '   ')).toEqual([])
    expect(searchLessons(index, 'a')).toEqual([]) // stop-word length
    expect(searchLessons(index, 'zzqqxxqqzz')).toEqual([])
  })

  it('returns a snippet excerpting a body match when possible', () => {
    const results = searchLessons(index, 'doctype')
    expect(results.length).toBeGreaterThan(0)
    const withBodySnippet = results.find((result) => result.snippet !== result.lesson.summary)
    expect(withBodySnippet?.snippet.toLowerCase()).toContain('doctype')
  })

  it('falls back to the summary when no section text matches', () => {
    const local = makeLanguage('x', [
      makeLesson({
        title: 'Geometry in CSS',
        summary: 'Shapes are useful.',
        sections: [{ type: 'text', content: 'Nothing relevant here at all.' }],
      }),
    ])
    const results = searchLessons(buildSearchIndex([local]), 'geometry')
    expect(results.length).toBe(1)
    expect(results[0]!.snippet).toBe('Shapes are useful.')
  })

  it('ranks a title match above a body-only match', () => {
    const local = makeLanguage('x', [
      makeLesson({ id: 'title-hit', title: 'Flexbox layout', summary: '' }),
      makeLesson({
        id: 'body-hit',
        title: 'Unrelated title',
        summary: '',
        sections: [{ type: 'text', content: 'Learn about flexbox today.' }],
      }),
    ])
    const results = searchLessons(buildSearchIndex([local]), 'flexbox')
    expect(results[0]!.lesson.id).toBe('title-hit')
  })

  it('matches words that appear in different fields of the same lesson', () => {
    const local = makeLanguage('x', [
      makeLesson({
        id: 'cross-field',
        title: 'Flexbox layout',
        summary: '',
        sections: [{ type: 'text', content: 'Learn about grid alignment.' }],
      }),
    ])
    const results = searchLessons(buildSearchIndex([local]), 'flexbox grid')
    expect(results.map((result) => result.lesson.id)).toEqual(['cross-field'])
  })

  it('ignores common stop words', () => {
    const withoutStopWords = searchLessons(index, 'flexbox')
    const withStopWords = searchLessons(index, 'the flexbox')
    expect(withStopWords.map((result) => result.lesson.id)).toEqual(
      withoutStopWords.map((result) => result.lesson.id),
    )
  })

  it('is case-insensitive and ignores surrounding whitespace', () => {
    const results = searchLessons(index, '  FLEXBOX  ')
    expect(results.length).toBe(searchLessons(index, 'flexbox').length)
  })

  it('handles multiple hits across languages with stable result shape', () => {
    const results = searchLessons(index, 'table')
    for (const result of results) {
      expect(result.language).toBeDefined()
      expect(result.lesson.id).toBeTruthy()
      expect(typeof result.score).toBe('number')
      expect(typeof result.snippet).toBe('string')
    }
  })
})
