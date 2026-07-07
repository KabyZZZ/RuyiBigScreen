import { describe, expect, it } from 'vitest'

import { getDashboardData, resetSimulator } from '@/services/dashboardService'

describe('dashboardService', () => {
  it('returns dashboard data in mock mode', async () => {
    resetSimulator()
    const data = await getDashboardData()

    expect(data.summary.length).toBeGreaterThan(0)
    expect(data.trend.length).toBeGreaterThan(0)
    expect(data.activities.length).toBeGreaterThan(0)
  })

  it('returns different data on consecutive calls', async () => {
    resetSimulator()
    const first = await getDashboardData()
    const second = await getDashboardData()

    // updatedAt should change between calls
    expect(second.updatedAt).not.toBe(first.updatedAt)
  })

  it('trend array stays within sliding window limit', async () => {
    resetSimulator()
    // Call many times to fill the sliding window
    for (let i = 0; i < 20; i++) {
      await getDashboardData()
    }
    const data = await getDashboardData()
    expect(data.trend.length).toBeLessThanOrEqual(10)
  })

  it('categories sum to 100', async () => {
    resetSimulator()
    const data = await getDashboardData()
    const total = data.categories.reduce((sum, c) => sum + c.value, 0)
    expect(total).toBe(100)
  })
})
