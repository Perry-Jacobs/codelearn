import type { InputQuizQuestion, QuizQuestion } from '../content/types'

/**
 * Quiz attempt selection shared by the Quiz component.
 *
 * Each attempt draws a fresh mix from the lesson's question bank so retaking a
 * quiz exercises different questions. Pure functions, unit-tested in
 * `quiz-selection.test.ts`.
 */
export function isInputQuestion(question: QuizQuestion): question is InputQuizQuestion {
  return question.type === 'input'
}

export function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
  }

  return shuffled
}

function questionKey(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[`*_'"’“”]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/[?.!]+$/g, '')
}

/**
 * Draw 5-6 unique questions from the pool, mixing at most 2 short-answer
 * practical (input) questions with multiple-choice questions. Duplicate ids
 * and near-duplicate question texts are dropped first.
 */
export function pickQuizQuestions(pool: QuizQuestion[]): QuizQuestion[] {
  const unique: QuizQuestion[] = []
  const seenIds = new Set<string>()
  const seenText = new Set<string>()

  for (const question of pool) {
    const textKey = questionKey(question.question)
    if (seenIds.has(question.id) || seenText.has(textKey)) continue
    seenIds.add(question.id)
    seenText.add(textKey)
    unique.push(question)
  }

  const count = Math.min(unique.length, 5 + Math.floor(Math.random() * 2))
  const practical = unique.filter(isInputQuestion)
  const selection = unique.filter((question) => !isInputQuestion(question))
  const practicalCount = Math.min(practical.length, 2, Math.max(1, count - 1))
  const chosen = [
    ...shuffle(practical).slice(0, practicalCount),
    ...shuffle(selection).slice(0, count - practicalCount),
  ]

  if (chosen.length < count) {
    const chosenIds = new Set(chosen.map((question) => question.id))
    chosen.push(
      ...shuffle(unique.filter((question) => !chosenIds.has(question.id))).slice(
        0,
        count - chosen.length,
      ),
    )
  }

  return shuffle(chosen)
}
