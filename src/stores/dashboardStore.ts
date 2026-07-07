import { defineStore } from 'pinia'

import { logger } from '@/logs/logger'
import { getDashboardData } from '@/services/dashboardService'
import type { DashboardData } from '@/types/dashboard'

interface DashboardState {
  data: DashboardData | null
  loading: boolean
  error: string
}

const REFRESH_INTERVAL_MS = 2_000
let refreshTimer: number | undefined

export const useDashboardStore = defineStore('dashboard', {
  state: (): DashboardState => ({
    data: null,
    loading: false,
    error: '',
  }),
  actions: {
    async fetchDashboard() {
      this.loading = true
      this.error = ''

      try {
        this.data = await getDashboardData()
        logger.info('Dashboard data loaded')
      } catch (error) {
        this.error = error instanceof Error ? error.message : '数据加载失败'
        logger.error('Dashboard data load failed', { error: this.error })
      } finally {
        this.loading = false
      }
    },

    startRealtime() {
      this.stopRealtime()
      refreshTimer = window.setInterval(() => {
        void this.fetchDashboard()
      }, REFRESH_INTERVAL_MS)
      logger.info('Realtime data refresh started')
    },

    stopRealtime() {
      if (refreshTimer) {
        window.clearInterval(refreshTimer)
        refreshTimer = undefined
        logger.info('Realtime data refresh stopped')
      }
    },
  },
})
