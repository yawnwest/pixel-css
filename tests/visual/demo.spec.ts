import { expect, test, type Page } from '@playwright/test'

async function openDemo(page: Page) {
  await page.goto('./')
  await page.evaluate(() => document.fonts.ready)
}

function slug(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
}

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} mode`, () => {
    test.use({ colorScheme })

    test('panels', async ({ page }) => {
      await openDemo(page)
      const panels = page.locator('.panel')
      const count = await panels.count()
      expect(count).toBeGreaterThan(0)
      for (let i = 0; i < count; i++) {
        const panel = panels.nth(i)
        const name = slug(await panel.locator('.panel-header').innerText())
        await expect(panel, name).toHaveScreenshot(`${colorScheme}-panel-${name}.png`)
      }
    })

    test('headings', async ({ page }) => {
      await openDemo(page)
      for (const heading of ['h1', 'h2', 'h3']) {
        await expect(page.locator(heading).first()).toHaveScreenshot(
          `${colorScheme}-${heading}.png`
        )
      }
    })

    test('open panel footer', async ({ page }) => {
      await openDemo(page)
      const panel = page.locator('.panel', { has: page.locator('#button-demo') })
      await panel.locator('summary').click()
      await expect(panel).toHaveScreenshot(`${colorScheme}-panel-footer-open.png`)
    })

    test('button states', async ({ page }) => {
      await openDemo(page)
      const demo = page.locator('#button-demo')

      await demo.getByRole('button', { name: 'Primary' }).hover()
      await expect(demo).toHaveScreenshot(`${colorScheme}-button-hover.png`)

      await page.mouse.down()
      await expect(demo).toHaveScreenshot(`${colorScheme}-button-active.png`)
      await page.mouse.up()
    })

    // Without a prior mouse interaction, focus() counts as keyboard focus (:focus-visible).
    test('focus rings', async ({ page }) => {
      await openDemo(page)
      for (const [id, field] of [
        ['button-demo', 'button'],
        ['input-demo', 'input'],
        ['textarea-demo', 'textarea'],
        ['select-demo', 'select'],
      ]) {
        const demo = page.locator(`#${id}`)
        const target = demo.locator(field).first()
        await target.focus()
        expect(await target.evaluate((el) => el.matches(':focus-visible'))).toBe(true)
        await expect(demo).toHaveScreenshot(`${colorScheme}-${id}-focus.png`)
      }
    })
  })
}

test('dark mode on a single element', async ({ page }) => {
  await openDemo(page)
  const panel = page.locator('.panel', { has: page.locator('#button-demo') })
  await panel.evaluate((el) => el.setAttribute('data-theme', 'dark'))
  await expect(panel).toHaveScreenshot('nested-dark-panel.png')
})
