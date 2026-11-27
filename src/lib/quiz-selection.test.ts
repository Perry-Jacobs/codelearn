import { describe, expect, it, vi } from 'vitest'
import type { QuizQuestion } from '../content/types'
import { isInputQuestion, pickQuizQuestions, shuffle } from './quiz-selection'

const choice = (id: string, question: string): QuizQuestion => ({
  id,
  question,
  options: ['a', 'b', 'c'],
  answer: 0,
  explanation: '',
})

const input = (id: string, question: string): QuizQuestion => ({
  id,
  type: 'input',
  question,
  acceptedAnswers: ['p'],
  explanation: '',
})

describe('shuffle', () => {
  it('returns a new array with the same members', () => {
    const items = [1, 2, 3, 4, 5]
    const shuffled = shuffle(items)

    expect(shuffled).not.toBe(items)
    expect([...shuffled].sort()).toEqual([...items].sort())
  })

  it('leaves an empty or single-item array untouched', () => {
    expect(shuffle([])).toEqual([])
    expect(shuffle(['x'])).toEqual(['x'])
  })

  it('swaps every index deterministically when Math.random returns 0.5', () => {
    const spy = vi.spyOn(Math, 'random').mockReturnValue(0.5)
    // index 2 swaps with floor(0.5 * 3) = 1 -> [1, 3, 2]
    // index 1 swaps with floor(0.5 * 2) = 1 -> unchanged
    expect(shuffle([1, 2, 3])).toEqual([1, 3, 2])
    spy.mockRestore()
  })
})

describe('isInputQuestion', () => {
  it('discriminates input questions', () => {
    expect(isInputQuestion(input('i', 'Q'))).toBe(true)
    expect(isInputQuestion(choice('c', 'Q'))).toBe(false)
  })
})

describe('pickQuizQuestions', () => {
  const bank = [
    ...Array.from({ length: 10 }, (_, index) => choice(`c${index}`, `Choice ${index}`)),
    ...Array.from({ length: 4 }, (_, index) => input(`i${index}`, `Input ${index}`)),
  ]

  it('draws 5 or 6 questions from a large bank', () => {
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const picked = pickQuizQuestions(bank)
      expect(picked.length).toBeGreaterThanOrEqual(5)
      expect(picked.length).toBeLessThanOrEqual(6)
    }
  })

  it('never returns duplicate questions', () => {
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const ids = pickQuizQuestions(bank).map((question) => question.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('mixes 1-2 practical questions with the rest when available', () => {
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const picked = pickQuizQuestions(bank)
      const practical = picked.filter(isInputQuestion).length
      expect(practical).toBeGreaterThanOrEqual(1)
      expect(practical).toBeLessThanOrEqual(2)
    }
  })

  it('returns every question when the bank is smaller than the draw size', () => {
    const small = [choice('a', 'A'), input('b', 'B'), choice('c', 'C')]
    expect(pickQuizQuestions(small).length).toBe(3)
  })

  it('handles an empty bank', () => {
    expect(pickQuizQuestions([])).toEqual([])
  })

  it('returns only practical questions when the bank has no choice questions', () => {
    const onlyPractical = Array.from({ length: 8 }, (_, index) =>
      input(`i${index}`, `Q${index}`),
    )
    const picked = pickQuizQuestions(onlyPractical)
    expect(picked.length).toBeGreaterThanOrEqual(5)
    expect(picked.length).toBeLessThanOrEqual(6)
    expect(picked.every(isInputQuestion)).toBe(true)
  })

  it('keeps the first of questions that share an id or question text', () => {
    const pool = [
      choice('x', 'Same question?'),
      choice('x', 'Same question?'),
      choice('y', 'Same question?'),
      ...Array.from({ length: 4 }, (_, index) => choice(`c${index}`, `Choice ${index}`)),
    ]

    const picked = pickQuizQuestions(pool)
    const ids = picked.map((question) => question.id)
    // "x" survives as the first occurrence; "x"-duplicate and "y" (same text)
    // are dropped, so exactly 5 unique questions remain.
    expect(ids.filter((id) => id === 'x').length).toBe(1)
    expect(ids).not.toContain('y')
    expect(picked.length).toBe(5)
  })
})
