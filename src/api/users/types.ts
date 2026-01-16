export interface RecentPayment {
  uuid: string
  amount: number
  currency: string
  status: string
  payment_method?: string
  provider_type?: string
  created_at?: string
}

export interface UserItem {
  uuid: string
  email: string
  username: string
  first_name: string | null
  last_name: string | null
  is_active: boolean
  is_verified: boolean
  deleted_at: string | null
  created_at: string
  updated_at: string | null
  active_plan: string | null
  active_since: string | null
  total_queries_consumed: number
  recent_payment: RecentPayment | null
  recent_payment_status: string | null
  active_subscription_status: string | null
}

export interface PaginatedUsers {
  data: UserItem[]
  total: number
  page: number
  limit: number
  total_pages: number
}

export interface UsersResponse {
  success: boolean
  data: PaginatedUsers
}

export interface UsersRequestParams {
  page?: number
  limit?: number
  email_search?: string
  status?: string
  order_by?: string
  // optional date filters (server may or may not support)
  start_date?: string
  end_date?: string
}
