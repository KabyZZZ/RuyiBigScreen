import { nextDashboardFrame, resetRealtimeDashboardSimulator } from '@/mocks/realtimeDashboardSimulator'
import { getDataSource } from '@/services/dataSource'
import { http } from '@/services/http'
import type { DashboardData } from '@/types/dashboard'

let simulatorInitialized = false

export async function getDashboardData(): Promise<DashboardData> {
  if (getDataSource() === 'mock') {
    if (!simulatorInitialized) {
      resetRealtimeDashboardSimulator()
      simulatorInitialized = true
    }
    return Promise.resolve(nextDashboardFrame())
  }

  const response = await http.get<DashboardData>('/api/dashboard')
  return response.data
}

export function resetSimulator() {
  resetRealtimeDashboardSimulator()
  simulatorInitialized = false
}
