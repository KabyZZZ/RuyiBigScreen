import { expect, test } from '@playwright/test'

test('renders the RuyiBigScreen dashboard', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text())
    }
  })

  await page.goto('/')

  await expect(page.getByRole('heading', { name: /如意数据大屏 RuyiBigScreen/ })).toBeVisible()
  await expect(page.getByTestId('metric-card').first()).toBeVisible()
  await expect(page.getByTestId('data-hub-chart')).toBeVisible()
  await expect(page.getByText('今日访问量')).toBeVisible()
  await expect(page.locator('canvas').first()).toBeVisible()

  // Wait for at least one realtime refresh cycle
  await page.waitForTimeout(3_000)

  expect(errors).toEqual([])
})
