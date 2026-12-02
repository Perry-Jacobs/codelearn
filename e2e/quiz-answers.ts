import type { QuizQuestion } from '../src/content/types'

export interface QuizAnswerPlan {
  question: QuizQuestion
  /** Text to fill for input questions. */
  typeText?: string
  /** Correct option text to select for choice questions. */
  optionText?: string
}

/**
 * Normalize question text for matching the rendered quiz legend against the
 * content data: lowercase, drop markup-marker characters, collapse spaces,
 * and strip a leading question number ("01").
 */
export function normalizeQuestionText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/^[\s\d]+/, '')
    .replace(/[`*_'’“”]/g, '')
    .replace(/\s+/g, ' ')
}

/**
 * Build a lookup of every question in a lesson's composed quiz bank, mapping
 * normalized question text to the action needed to answer it correctly.
 */
export function buildQuizAnswerPlans(questions: QuizQuestion[]): QuizAnswerPlan[] {
  return questions.map((question) => ({
    question,
    typeText: question.type === 'input' ? question.acceptedAnswers[0] : undefined,
    optionText:
      question.type === 'input' ? undefined : question.options[question.answer],
  }))
}

/**
 * Find the plan for a question rendered in the quiz legend. The legend may
 * contain extra text (question number), so the longest data question that is
 * a substring of the legend wins. Returns null when nothing matches, which
 * lets the test fail with a helpful message.
 */
export function matchQuestion(
  legendText: string,
  plans: QuizAnswerPlan[],
): QuizAnswerPlan | null {
  const normalized = normalizeQuestionText(legendText)

  let best: QuizAnswerPlan | null = null
  for (const plan of plans) {
    const candidate = normalizeQuestionText(plan.question.question)
    if (normalized.includes(candidate)) {
      if (!best || candidate.length > normalizeQuestionText(best.question.question).length) {
        best = plan
      }
    }
  }

  return best
}
