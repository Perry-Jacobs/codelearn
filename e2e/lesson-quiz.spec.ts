import { expect, test } from '@playwright/test'
import { languages } from '../src/content'
import { lessonKey } from '../src/lib/course'
import { buildQuizAnswerPlans, matchQuestion } from './quiz-answers'

const language = languages.find((entry) => entry.id === 'html')!
const lesson = language.lessons[0]
const key = lessonKey(language.id, lesson.id)

test.describe.serial(() => {
  // Clean progress storage so the run always starts from the same state.
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear())
  })

  test('learner walks to the quiz, passes it, and progress is recorded', async ({
    page,
  }) => {
    const plans = buildQuizAnswerPlans(lesson.quiz)

    await page.goto(`/languages/${language.id}/lessons/${lesson.id}`)
    await expect(
      page.getByRole('heading', { level: 1, name: lesson.title }),
    ).toBeVisible()

    // Jump straight to the quiz chapter from the chapter rail.
    await page.getByRole('button', { name: 'Knowledge check' }).click()
    await expect(page.getByRole('heading', { name: 'Knowledge check' })).toBeVisible()
    await expect(page.locator('fieldset').first()).toBeVisible()

    // Answer every question correctly, then finish. The quiz is a carousel:
    // one question at a time, "Next question" until the last, "Finish quiz".
    for (let index = 0; ; index += 1) {
      expect(index).toBeLessThan(10) // Guard against an unexpected carousel state.

      const legendText = (await page.locator('fieldset legend').textContent()) ?? ''
      const plan = matchQuestion(legendText, plans)
      expect(plan, `no content question matches legend: ${legendText}`).toBeTruthy()

      if (plan!.typeText !== undefined) {
        await page.getByLabel('Your answer').fill(plan!.typeText)
      } else {
        // The quiz shuffles options per attempt, so select by the authored
        // answer text instead of assuming a fixed option index. The radio is
        // visually hidden but its accessible name is the option text.
        await page
          .getByRole('radio', { name: plan!.optionText!, exact: true })
          .check({ force: true })
      }

      const nextButton = page.getByRole('button', { name: 'Next question' })
      if (await nextButton.isVisible()) {
        await nextButton.click()
        continue
      }

      await page.getByRole('button', { name: 'Finish quiz' }).click()
      break
    }

    // Every answer was correct, so the run must be a full pass.
    const result = page.getByRole('status').first()
    await expect(result).toContainText('Ka-boom! You passed.')
    await expect(result).toContainText(/You scored \d+ of \d+ \(100%\)/)

    // Progress is persisted in localStorage under the stable key.
    const progress = JSON.parse(
      await page.evaluate(() => localStorage.getItem('codelearn:progress:v1') ?? '{}'),
    ) as { completed: string[]; bestScores: Record<string, number> }
    expect(progress.completed).toContain(key)
    expect(progress.bestScores[key]).toBe(100)

    // The lesson page reflects completion.
    await expect(page.getByText('✓ Completed')).toBeVisible()
  })

  test('deep-links a chapter via ?chapter= and keeps the URL in sync', async ({
    page,
  }) => {
    // A shared link straight to the quiz chapter opens it immediately.
    await page.goto(`/languages/${language.id}/lessons/${lesson.id}?chapter=quiz`)
    await expect(page.getByRole('heading', { name: 'Knowledge check' })).toBeVisible()
    await expect(page.locator('fieldset').first()).toBeVisible()

    // Switching chapters mirrors the choice into the URL.
    await page.getByRole('button', { name: 'Wrap-up and takeaways' }).click()
    await expect(page).toHaveURL(/chapter=wrap-up$/)
    await expect(page.getByText('Key takeaways')).toBeVisible()

    // An unknown chapter value is ignored: the overview still renders.
    await page.goto(`/languages/${language.id}/lessons/${lesson.id}?chapter=bogus`)
    await expect(
      page.getByRole('heading', { name: 'What you will learn' }),
    ).toBeVisible()
  })

  test('loads the Monaco editor with syntax highlighting on a lesson', async ({
    page,
  }) => {
    await page.goto(`/languages/${language.id}/lessons/${lesson.id}`)

    // Code blocks live in the concept steps; walk to the first one.
    await page.getByRole('button', { name: 'Next step' }).click()

    // Code blocks lazily load the Monaco editor once scrolled into view.
    const editor = page.locator('.monaco-editor').first()
    await expect(editor).toBeVisible({ timeout: 20_000 })

    // Syntax highlighting must survive any editor slimming: highlighted
    // tokens carry the mtk* token classes.
    await expect(editor.locator('span[class*=mtk]').first()).toBeVisible()
  })

  test('javascript track serves a full beginner course', async ({ page }) => {
    const js = languages.find((entry) => entry.id === 'javascript')!

    // The course page lists every lesson and its stats.
    await page.goto('/languages/javascript')
    await expect(page.getByRole('heading', { level: 1, name: 'JavaScript' })).toBeVisible()
    await expect(page.getByText('10 lessons').first()).toBeVisible()
    await expect(page.locator('ol li', { hasText: js.lessons[0]!.title })).toBeVisible()

    // The quiz carousel works with the random-mix draw like the other tracks.
    await page.goto(`/languages/javascript/lessons/${js.lessons[0]!.id}?chapter=quiz`)
    await expect(page.getByRole('heading', { name: 'Knowledge check' })).toBeVisible()
    await expect(page.locator('fieldset').first()).toBeVisible()
    await expect(
      page.getByText(/random questions from a \d+-question bank/),
    ).toBeVisible()
  })

  test('javascript playground runs code and shows console output', async ({ page }) => {
    // The first JS lesson's playground logs on load; its host html is empty,
    // so the Console tab is selected automatically.
    await page.goto('/languages/javascript/lessons/what-is-javascript?chapter=wrap-up')

    await expect(page.getByRole('button', { name: 'JS' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'HTML' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'CSS' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Console', exact: true })).toBeVisible()

    // The starter code ran inside the sandbox and its log is shown.
    await expect(page.getByRole('log')).toContainText('Hello, world!')
    await expect(page.getByRole('log')).toContainText('5')
  })

  test('the DOM playground reacts to clicks inside the sandbox', async ({ page }) => {
    await page.goto('/languages/javascript/lessons/the-dom?chapter=wrap-up')

    // The DOM lesson's playground has visible HTML, so the Page tab is open.
    const sandbox = page.frameLocator('iframe[title*="counter" i]')
    await expect(sandbox.locator('#counter')).toContainText('0 clicks')

    // A click can race the sandbox script attachment, so retry the whole
    // click-and-verify cycle until the counter moves off zero.
    await expect(async () => {
      await sandbox.locator('#plus').click()
      await expect(sandbox.locator('#counter')).not.toHaveText('0 clicks', {
        timeout: 1000,
      })
    }).toPass({ timeout: 15_000 })

    // The click handler also logged to the console tab.
    await page.getByRole('button', { name: 'Console', exact: true }).click()
    await expect(page.getByRole('log')).toContainText(/clicked! \d+/)
  })

  test('navbar search finds lessons and opens the first result', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Search lessons').fill('flexbox')

    // No Enter needed: results appear as the query is typed.
    await expect(page).toHaveURL(/\/search\?q=flexbox$/)
    await expect(page.getByText(/lesson.*match/)).toBeVisible()

    // Live filtering: extending the query narrows the result set without
    // any additional interaction. Target the page's own search box, not the
    // navbar's.
    await page.locator('main').getByRole('searchbox').fill('flexbox grid')
    await expect(page.getByText(/lesson.*match/)).toBeVisible()

    const firstResult = page.locator('main ul li a').first()
    await firstResult.click()

    await expect(page).toHaveURL(/\/languages\//)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })
})
