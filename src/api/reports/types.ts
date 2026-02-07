/**
 * Reports API Types
 * Defines request and response types for report management APIs
 */

export interface ReportType {
  type: string
  sub_types: string[]
}

export interface Report {
  uuid: string
  encoded_uuid: string
  name: string
  report_type: string
  report_sub_type: string
  created_by: number
  created_by_user?: {
    uuid: string
    email: string
    first_name: string
    last_name: string
  }
  format: string
  path: string
  is_deleted: boolean
  status: 'success' | 'error' | 'pending'
  date_range_start: string
  date_range_end: string
  error_message: string | null
  created_at: string
  updated_at: string
}

export interface ReportsPaginatedResponse {
  reports: Report[]
  total_count: number
  skip: number
  limit: number
}

export interface GenerateReportRequest {
  report_type: string
  report_sub_type: string
  date_range_start: string
  date_range_end: string
  format: string
}

export interface GetReportsParams {
  skip?: number
  limit?: number
  sort_by?: string
  sort_order?: string
  report_type?: string
  report_sub_type?: string
  status?: string
  created_by_encoded_uuid?: string
  date_range_start?: string
  date_range_end?: string
}

