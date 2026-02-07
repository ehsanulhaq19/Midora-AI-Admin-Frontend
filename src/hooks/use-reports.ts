'use client'

import { useState, useCallback } from 'react'
import {
  getAvailableReportTypes,
  generateReport,
  getReports,
  deleteReport,
  downloadReport,
  type ReportType,
  type Report,
  type ReportsPaginatedResponse,
  type GenerateReportRequest,
  type GetReportsParams,
} from '@/api/reports'

interface UseReportsReturn {
  reportTypes: ReportType[]
  reports: Report[]
  loading: boolean
  error: {
    error_message?: string
    [key: string]: any
  } | null
  fetchReportTypes: () => Promise<void>
  generateNewReport: (request: GenerateReportRequest) => Promise<void>
  fetchReports: (params?: GetReportsParams) => Promise<ReportsPaginatedResponse>
  deleteReportById: (encoded_uuid: string) => Promise<void>
  downloadReportFile: (encoded_uuid: string) => Promise<void>
}

/**
 * Custom hook for managing reports
 * Handles fetching, generating, deleting, and downloading reports
 * All errors thrown from API calls are returned in object format with error_message
 */
export const useReports = (): UseReportsReturn => {
  const [reportTypes, setReportTypes] = useState<ReportType[]>([])
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<{
    error_message?: string
    [key: string]: any
  } | null>(null)

  /**
   * Fetch available report types
   */
  const fetchReportTypes = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const types = await getAvailableReportTypes()
      setReportTypes(types)
    } catch (err: any) {
      const errorObj = {
        error_message: err?.message || 'Failed to fetch report types',
      }
      setError(errorObj)
      throw errorObj
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * Generate a new report
   */
  const generateNewReport = useCallback(async (request: GenerateReportRequest) => {
    try {
      setLoading(true)
      setError(null)
      await generateReport(request)
    } catch (err: any) {
      const errorObj = {
        error_message: err?.message || 'Failed to generate report',
      }
      setError(errorObj)
      throw errorObj
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * Fetch reports with optional filtering and pagination
   */
  const fetchReports = useCallback(
    async (params?: GetReportsParams): Promise<ReportsPaginatedResponse> => {
      try {
        setLoading(true)
        setError(null)
        const response = await getReports(params)
        setReports(response.reports)
        return response
      } catch (err: any) {
        const errorObj = {
          error_message: err?.message || 'Failed to fetch reports',
        }
        setError(errorObj)
        throw errorObj
      } finally {
        setLoading(false)
      }
    },
    []
  )

  /**
   * Delete a report by UUID
   */
  const deleteReportById = useCallback(async (encoded_uuid: string) => {
    try {
      setError(null)
      await deleteReport(encoded_uuid)
    } catch (err: any) {
      const errorObj = {
        error_message: err?.message || 'Failed to delete report',
      }
      setError(errorObj)
      throw errorObj
    }
  }, [])

  /**
   * Download a report file
   */
  const downloadReportFile = useCallback(async (encoded_uuid: string) => {
    try {
      setError(null)
      await downloadReport(encoded_uuid)
    } catch (err: any) {
      const errorObj = {
        error_message: err?.message || 'Failed to download report',
      }
      setError(errorObj)
      throw errorObj
    }
  }, [])

  return {
    reportTypes,
    reports,
    loading,
    error,
    fetchReportTypes,
    generateNewReport,
    fetchReports,
    deleteReportById,
    downloadReportFile,
  }
}

