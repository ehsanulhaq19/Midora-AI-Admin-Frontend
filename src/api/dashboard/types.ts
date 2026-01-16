export interface DateRange {
  start_date: string | null
  end_date: string | null
}

export interface OverallMetrics {
  total_users: number
  active_users: number
  total_queries: number
  active_subscriptions: number
  date_range: DateRange
}

export interface UserMetrics {
  total_users: number
  active_users: number
  verified_users: number
  inactive_users: number
  date_range: DateRange
}

export interface QueryMetrics {
  total_queries: number
  successful_queries: number
  failed_queries: number
  success_rate: number
  date_range: DateRange
}

export interface SubscriptionMetrics {
  active_subscriptions: number
  all_active_subscriptions: number
  trialing_subscriptions: number
  canceled_subscriptions: number
  paused_subscriptions: number
  date_range: DateRange
}

export interface AnalyticsData {
  overall_metrics: OverallMetrics
  user_metrics: UserMetrics
  query_metrics: QueryMetrics
  subscription_metrics: SubscriptionMetrics
}

export interface AnalyticsResponse {
  success: boolean
  data: AnalyticsData
}

export interface AnalyticsRequest {
  start_date?: string
  end_date?: string
}
