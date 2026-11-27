import { describe, expect, it } from 'vitest'
import { languages } from '../content'
import type { Language, Lesson } from '../content/types'
import {
  courseMinutes,
  courseProgress,
  courseQuizCount,
  firstIncompleteCourse,
  lessonKey,
  nextLesson,
  overallProgress,
} from './course'

function makeLanguage(
  id: string,
  lessonIds: string[],
  overrides: Partial<Language> = {},
): Language {
  const lessons: Lesson[] = lessonIds.map((lessonId) => ({
    id: lessonId,
    title: lessonId,
    summary: '',
    minutes: 10,
    objectives: [],
    sections: [],
    takeaways: [],
    quiz: [
      {
        id: 'q1',
        question: 'Q',
        options: ['a', 'b'],
        answer: 0,
        explanation: '',
      },
    ],
  }))

  return {
    id,
    name: id,
    monogram: id.slice(0, 2).toUpperCase(),
    category: 'web',
    tagline: '',
    description: '',
    difficulty: 'Beginner',
    accent: '#38bdf8',
    lessons,
    ...overrides,
  }
}

describe('lessonKey', () => {
  it('joins language and lesson ids', () => {
    expect(lessonKey('html', 'lists')).toBe('html/lists')
  })
})

describe('courseProgress', () => {
  const language = makeLanguage('html', ['a', 'b', 'c', 'd'])

  it('counts completed lessons and reports percent', () => {
    const completed = new Set(['html/a', 'html/c'])
    expect(courseProgress(language, completed)).toEqual({
      completed: 2,
      total: 4,
      percent: 50,
    })
  })

  it('is zero for an empty progress set', () => {
    expect(courseProgress(language, new Set())).toEqual({
      completed: 0,
      total: 4,
      percent: 0,
    })
  })

  it('handles a course with no lessons', () => {
    expect(courseProgress(makeLanguage('x', []), new Set())).toEqual({
      completed: 0,
      total: 0,
      percent: 0,
    })
  })
})

describe('nextLesson', () => {
  const language = makeLanguage('html', ['a', 'b', 'c'])

  it('returns the first incomplete lesson', () => {
    expect(nextLesson(language, new Set(['html/a']))?.id).toBe('b')
  })

  it('returns null when every lesson is complete', () => {
    const all = new Set(['html/a', 'html/b', 'html/c'])
    expect(nextLesson(language, all)).toBeNull()
  })
})

describe('courseMinutes and courseQuizCount', () => {
  it('sums across lessons', () => {
    const language = makeLanguage('html', ['a', 'b'])
    expect(courseMinutes(language)).toBe(20)
    expect(courseQuizCount(language)).toBe(2)
  })
})

describe('overallProgress', () => {
  it('totals lessons across languages', () => {
    const html = makeLanguage('html', ['a', 'b'])
    const css = makeLanguage('css', ['c', 'd', 'e'])
    const completed = new Set(['html/a', 'css/c', 'css/d'])

    expect(overallProgress([html, css], completed)).toEqual({
      completed: 3,
      total: 5,
      percent: 60,
    })
  })
})

describe('firstIncompleteCourse', () => {
  const html = makeLanguage('html', ['a', 'b'])
  const css = makeLanguage('css', ['c', 'd'])

  it('returns null when nothing is started', () => {
    expect(firstIncompleteCourse([html, css], new Set())).toBeNull()
  })

  it('returns null when everything is complete', () => {
    const all = new Set(['html/a', 'html/b', 'css/c', 'css/d'])
    expect(firstIncompleteCourse([html, css], all)).toBeNull()
  })

  it('resumes the first started-but-unfinished course', () => {
    const completed = new Set(['html/a', 'css/c'])
    const resume = firstIncompleteCourse([html, css], completed)

    expect(resume?.language.id).toBe('html')
    expect(resume?.lesson.id).toBe('b')
  })

  it('skips untouched courses ahead of started ones', () => {
    const completed = new Set(['css/c'])
    const resume = firstIncompleteCourse([html, css], completed)

    expect(resume?.language.id).toBe('css')
    expect(resume?.lesson.id).toBe('d')
  })
})

describe('real content', () => {
  it('finds a resume target once each course has been started', () => {
    for (const language of languages) {
      if (language.comingSoon) continue
      const first = language.lessons[0]
      const completed = new Set([lessonKey(language.id, first.id)])
      const resume = firstIncompleteCourse([language], completed)

      expect(resume, language.id).not.toBeNull()
      expect(resume?.language.id).toBe(language.id)
      // The first lesson is complete, so the resume target is a later lesson.
      expect(resume?.lesson.id).not.toBe(first.id)
    }
  })

  it('returns null for untouched real courses', () => {
    for (const language of languages) {
      if (language.comingSoon) continue
      expect(firstIncompleteCourse([language], new Set())).toBeNull()
    }
  })
})
