/**
 * Reports API
 * Handles report management, generation, and retrieval
 */

import { makeApiCall } from '@/api/mixinApi/api'
import { tokenManager } from '@/lib/token-manager'
import axios from 'axios'
import { appConfig } from '@/config/app'
import type {
  ReportType,
  Report,
  ReportsPaginatedResponse,
  GenerateReportRequest,
  GetReportsParams,
} from './types'

/**
 * Get available report types with their sub-types
 */
export const getAvailableReportTypes = async (): Promise<ReportType[]> => {
  const response = await makeApiCall<{ data: ReportType[] }>({
    url: 'admin/reports/types/available',
    method: 'GET',
  })
  
  // Handle different response formats
  if (Array.isArray(response)) {
    return response
  }
  
  if (response?.data && Array.isArray(response.data)) {
    return response.data
  }
  
  return []
}

/**
 * Generate a new report
 */
export const generateReport = async (
  request: GenerateReportRequest,
): Promise<Report> => {
  const response = await makeApiCall<Report>({
    url: 'admin/reports/generate',
    method: 'POST',
    data: request,
  })
  return response?.data || response
}

/**
 * Get list of reports with filtering and pagination
 */
export const getReports = async (
  params?: GetReportsParams,
): Promise<ReportsPaginatedResponse> => {
  const response = await makeApiCall<ReportsPaginatedResponse>({
    url: 'admin/reports/list',
    method: 'GET',
    params: {
      skip: params?.skip || 0,
      limit: params?.limit || 10,
      ...params,
    },
  })
  return response?.data || response
}

/**
 * Get a specific report by UUID
 */
export const getReport = async (encoded_uuid: string): Promise<Report> => {
  const response = await makeApiCall<Report>({
    url: `admin/reports/${encoded_uuid}`,
    method: 'GET',
  })
  return response?.data || response
}

/**
 * Delete a report (soft delete)
 */
export const deleteReport = async (encoded_uuid: string): Promise<void> => {
  await makeApiCall<void>({
    url: `admin/reports/${encoded_uuid}`,
    method: 'DELETE',
  })
}

/**
 * Download a report file
 * Uses axios with proper authentication via token manager
 */
export const downloadReport = async (encoded_uuid: string): Promise<void> => {
  try {
    // Get token from token manager
    const token = tokenManager.getAccessToken()
    
    if (!token) {
      throw new Error('Authentication required. Please log in again.')
    }

    const url = `${appConfig.backendUrl}/api/v1/admin/reports/download/${encoded_uuid}`

    const response = await axios.get(url, {
      responseType: 'blob',
      headers: {
        Authorization: `Bearer ${token}`,
        'Accept': 'application/octet-stream',
      },
    })

    const blob = response.data
    if (!blob || blob.size === 0) {
      throw new Error('Downloaded file is empty')
    }

    // Extract filename from Content-Disposition header
    const contentDisposition = response.headers['content-disposition']
    let filename = `report_${encoded_uuid}.pdf`

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/)
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1]
      }
    }

    // Trigger download
    const downloadUrl = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = filename
    document.body.appendChild(link)

    try {
      link.click()
    } finally {
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
    }
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.error_message ||
      error?.message ||
      'Failed to download report'
    throw new Error(errorMessage)
  }
}

