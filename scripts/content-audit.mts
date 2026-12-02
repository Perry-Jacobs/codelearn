/**
 * Consistency audit for CodeLearn lesson content.
 * Run with: npm run audit
 *
 * Catches content mistakes that TypeScript alone cannot, such as quiz answer
 * indexes pointing at a nonexistent option, practice blanks whose ids do not
 * match the template placeholders, or code challenges without a solution.
 * Fails with exit code 1 when any issue is found, so it can run in CI.
 */
import { languages } from '../src/content/index'
import type {
  CodeChallengeSection,
  PlaygroundSection,
  Language,
  Lesson,
  PracticeSection,
  QuizQuestion,
  Section,
} from '../src/content/types'

let issues = 0
function report(message: string) {
  issues += 1
  console.log(`✕ ${message}`)
}

function warn(message: string) {
  console.log(`• ${message}`)
}

function auditQuiz(language: Language, lesson: Lesson) {
  const seenIds = new Set<string>()
  const seenQuestions = new Set<string>()

  lesson.quiz.forEach((question: QuizQuestion) => {
    if (seenIds.has(question.id)) {
      report(`${language.id}/${lesson.id}: duplicate quiz id "${question.id}"`)
    }
    seenIds.add(question.id)

    const normalizedQuestion = question.question.trim().toLowerCase().replace(/\s+/g, ' ')
    if (seenQuestions.has(normalizedQuestion)) {
      report(
        `${language.id}/${lesson.id}: duplicate question text "${question.question}"`,
      )
    }
    seenQuestions.add(normalizedQuestion)

    if (question.type === 'input') {
      if (!question.acceptedAnswers?.length) {
        report(
          `${language.id}/${lesson.id}: input question "${question.id}" has no accepted answers`,
        )
      }
      return
    }

    if (
      !Number.isInteger(question.answer) ||
      question.answer < 0 ||
      question.answer >= question.options.length
    ) {
      report(
        `${language.id}/${lesson.id}: question "${question.id}" answer index ${question.answer} out of range (${question.options?.length} options)`,
      )
    }

    const uniqueOptions = new Set(question.options)
    if (uniqueOptions.size !== question.options.length) {
      report(
        `${language.id}/${lesson.id}: question "${question.id}" has duplicate options`,
      )
    }
  })
}

function auditSection(
  language: Language,
  lesson: Lesson,
  section: Section,
  index: number,
) {
  const where = `${language.id}/${lesson.id} section[${index}]`

  if (section.type === 'code' || (section.type === 'concept' && section.code)) {
    const code = section.type === 'code' ? section.code : section.code!
    if (!code.trim()) report(`${where}: empty code`)
    if (section.type === 'concept' && !section.language) {
      report(`${where}: concept code missing "language"`)
    }
  }

  if (section.type === 'practice') {
    const practice = section as PracticeSection
    if (!practice.blanks.length) report(`${where}: practice section has no blanks`)

    const ids = new Set(practice.blanks.map((blank) => blank.id))
    if (ids.size !== practice.blanks.length) {
      report(`${where}: duplicate practice blank ids`)
    }
    const used = new Set<string>()
    const pattern = /\{\{([^}]+)\}\}/g
    let match: RegExpExecArray | null
    while ((match = pattern.exec(practice.template))) {
      const id = match[1].trim()
      if (!ids.has(id)) report(`${where}: template blank "{{${id}}}" has no blank entry`)
      used.add(id)
    }

    for (const blank of practice.blanks) {
      if (!used.has(blank.id)) report(`${where}: blank "${blank.id}" is not used in template`)
      if (!blank.answers?.length) report(`${where}: blank "${blank.id}" has no answers`)
    }
  }

  if (section.type === 'code-challenge') {
    const challenge = section as CodeChallengeSection
    if (!challenge.starterCode?.trim()) report(`${where}: empty starterCode`)
    if (!challenge.solution?.trim()) report(`${where}: empty solution`)
    if (!challenge.checks?.length) report(`${where}: no checks`)
    if (!challenge.language) report(`${where}: code-challenge missing language field`)
  }

  if (section.type === 'callout' && !['tip', 'note', 'warning'].includes(section.tone)) {
    report(`${where}: unknown callout tone "${(section as { tone: string }).tone}"`)
  }

  if (section.type === 'playground') {
    const playground = section as PlaygroundSection
    if (!playground.js?.trim()) report(`${where}: playground has no js`)
    if (playground.html === undefined) report(`${where}: playground missing html`)
    if (playground.css === undefined) report(`${where}: playground missing css`)
  }
}

/** Practice and code-challenge titles become DOM ids, so they must be unique within a lesson. */
function auditSectionTitleSlugs(language: Language, lesson: Lesson) {
  const seenSlugs = new Set<string>()

  for (const section of lesson.sections) {
    if (section.type !== 'practice' && section.type !== 'code-challenge' && section.type !== 'playground') continue
    const id = section.title.replace(/\s+/g, '-').toLowerCase()
    if (seenSlugs.has(id)) {
      report(`${language.id}/${lesson.id}: duplicate section title slug "${id}"`)
    }
    seenSlugs.add(id)
  }
}

for (const language of languages) {
  if (language.comingSoon) continue

  const lessonIds = new Set<string>()
  for (const lesson of language.lessons) {
    if (lessonIds.has(lesson.id)) {
      report(`${language.id}: duplicate lesson id "${lesson.id}"`)
    }
    lessonIds.add(lesson.id)

    if (!lesson.quiz?.length) {
      report(`${language.id}/${lesson.id}: lesson has no quiz questions`)
    } else if (lesson.quiz.length < 12) {
      // Quizzes draw 5-6 random questions per attempt; flag small banks.
      warn(`${language.id}/${lesson.id}: small quiz bank (${lesson.quiz.length} questions)`)
    }

    auditQuiz(language, lesson)
    lesson.sections.forEach((section, index) => auditSection(language, lesson, section, index))
    auditSectionTitleSlugs(language, lesson)
  }
}

for (const language of languages) {
  if (language.comingSoon) continue
  const quizzes = language.lessons.reduce((sum, lesson) => sum + lesson.quiz.length, 0)
  console.log(`${language.id}: ${language.lessons.length} lessons, ${quizzes} quiz questions`)
}

console.log(issues === 0 ? 'All checks passed.' : `${issues} issue(s) found.`)
process.exitCode = issues === 0 ? 0 : 1
