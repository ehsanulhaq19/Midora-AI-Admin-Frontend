import { makeApiCall } from '@/api/mixinApi/api'
import type {
  AnalyticsRequest,
  AnalyticsResponse,
} from './types'

/**
 * Get comprehensive analytics metrics
 * Fetches overall, user, query, and subscription metrics with optional date range filtering
 */
export const getAnalytics = async (params?: AnalyticsRequest): Promise<AnalyticsResponse> => {
  return makeApiCall<AnalyticsResponse>({
    url: 'admin/analytics',
    method: 'GET',
    params,
  })
}
