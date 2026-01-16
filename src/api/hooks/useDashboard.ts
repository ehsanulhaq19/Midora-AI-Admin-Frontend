import { useQuery } from '@tanstack/react-query'
import * as dashboardApi from '../dashboard/dashboardApi'
import type { AnalyticsRequest, AnalyticsData } from '../dashboard/types'

/**
 * Custom hook to fetch analytics data
 * Uses React Query for caching and automatic refetching
 */
export const useAnalytics = (params?: AnalyticsRequest) => {
  return useQuery({
    queryKey: ['analytics', params],
    queryFn: async () => {
      const response = await dashboardApi.getAnalytics(params)
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  })
}

/**
 * Custom hook to get overall metrics
 */
export const useOverallMetrics = (params?: AnalyticsRequest) => {
  const { data, isLoading, error } = useAnalytics(params)
  
  return {
    data: data?.overall_metrics,
    isLoading,
    error,
  }
}

/**
 * Custom hook to get user metrics
 */
export const useUserMetrics = (params?: AnalyticsRequest) => {
  const { data, isLoading, error } = useAnalytics(params)
  
  return {
    data: data?.user_metrics,
    isLoading,
    error,
  }
}

/**
 * Custom hook to get query metrics
 */
export const useQueryMetrics = (params?: AnalyticsRequest) => {
  const { data, isLoading, error } = useAnalytics(params)
  
  return {
    data: data?.query_metrics,
    isLoading,
    error,
  }
}

/**
 * Custom hook to get subscription metrics
 */
export const useSubscriptionMetrics = (params?: AnalyticsRequest) => {
  const { data, isLoading, error } = useAnalytics(params)
  
  return {
    data: data?.subscription_metrics,
    isLoading,
    error,
  }
}
