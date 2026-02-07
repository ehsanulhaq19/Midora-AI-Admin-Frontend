"use client"
import { useEffect, useState, useCallback } from "react"
import CustomTable from "@/components/common/Table/CustomTable"
import HeadingButton from "@/components/ui/heading_button"
import ActionsMenu from "@/components/common/ActionsMenu"
import { useTranslation } from "@/hooks/use-language"
import { CustomSelect } from "@/components/common/Input/CustomSelect"
import CustomDrawer from "@/components/ui/CustomDrawer"
import DocumentIcon from "@/icons/document-icon"
import CustomButton from "@/components/common/Button/CustomButton"
import GenerateReport from "@/components/reports/generateReport"
import { useTheme } from "@/hooks/use-theme"
import { useReports } from "@/hooks/use-reports"
import type { Report, GetReportsParams } from "@/api/reports"

export default function ReportsPage() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const { t } = useTranslation()
  const { reports, loading, error: hookError, fetchReports, deleteReportById, downloadReportFile } = useReports()
  
  const [localError, setLocalError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [generateReport, setGenerateReport] = useState(false)

  const [pagination, setPagination] = useState({
    skip: 0,
    limit: 10,
    total: 0,
  })

  const [filters, setFilters] = useState<GetReportsParams>({
    skip: 0,
    limit: 10,
    sort_by: "created_at",
    sort_order: "desc",
    status: "",
    report_type: "",
  })

  // Fetch reports
  const handleFetchReports = useCallback(async () => {
    try {
      setLocalError(null)
      const response = await fetchReports(filters)
      setPagination({
        skip: response.skip,
        limit: response.limit,
        total: response.total_count,
      })
    } catch (err: any) {
      const errorMsg = err?.error_message || "Failed to fetch reports"
      setLocalError(errorMsg)
      console.error("Error fetching reports:", err)
    }
  }, [filters, fetchReports])

  useEffect(() => {
    handleFetchReports()
  }, [handleFetchReports])

  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false)
    setGenerateReport(false)
  }, [])

  const handleGenerateReport = useCallback(() => {
    setGenerateReport(true)
    setDrawerOpen(true)
  }, [])

  const handleDownloadReport = useCallback(async (report: Report) => {
    try {
      // Validate that we have a valid UUID before attempting download
      if (!report?.uuid) {
        setLocalError("Invalid report: missing encoded UUID")
        console.error("Download error: Report missing uuid", report)
        return
      }

      setLocalError(null)
      await downloadReportFile(report.uuid)
      setSuccessMessage("Report downloaded successfully!")
      setTimeout(() => setSuccessMessage(null), 3000)
    } catch (err: any) {
      const errorMsg = err?.error_message || "Failed to download report"
      setLocalError(errorMsg)
      console.error("Download error:", err)
    }
  }, [downloadReportFile])

  const handleDeleteReport = useCallback(
    async (report: Report) => {
      // Validate that we have a valid UUID before attempting delete
      if (!report?.uuid) {
        setLocalError("Invalid report: missing UUID")
        console.error("Delete error: Report missing uuid", report)
        return
      }

      if (!window.confirm("Are you sure you want to delete this report?")) {
        return
      }

      setLocalError(null)
      try {
        console.log('Deleting report with UUID:', report.uuid)
        await deleteReportById(report.uuid)
        setSuccessMessage("Report deleted successfully!")
        setTimeout(() => {
          setSuccessMessage(null)
          handleFetchReports()
        }, 2000)
      } catch (err: any) {
        const errorMsg = err?.error_message || "Failed to delete report"
        setLocalError(errorMsg)
        console.error("Error deleting report:", err)
      }
    },
    [deleteReportById, handleFetchReports]
  )

  const handleSort = (field: string) => {
    const newOrder =
      filters.sort_by === field && filters.sort_order === "desc"
        ? "asc"
        : "desc"
    setFilters((prev) => ({
      ...prev,
      sort_by: field,
      sort_order: newOrder,
      skip: 0,
    }))
  }

  const columns = [
    {
      header: t("reports.columns.reportName"),
      accessorKey: "name",
      cell: (info: any) => {
        const name = info.getValue()
        return (
          <div className="flex items-center gap-2">
            <DocumentIcon stroke={`${isDark ? "#FFF" : "#1F1740"}`} />
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[rgba(41,50,65,0.9)] font-['Public_Sans'] text-[15px] font-bold leading-[20px] tracking-[-0.075px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {name}
            </span>
          </div>
        )
      },
    },
    {
      header: t("reports.columns.reportType"),
      accessorKey: "report_type",
      cell: (info: any) => {
        const type = info.getValue()
        return (
          <span className="table-content-styles-light">
            {type?.replace(/_/g, " ").toUpperCase()}
          </span>
        )
      },
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (info: any) => {
        const status = info.getValue()
        const statusColor = {
          success: "text-green-600 bg-green-50",
          error: "text-red-600 bg-red-50",
          pending: "text-yellow-600 bg-yellow-50",
        }
        return (
          <span
            className={`px-2 py-1 rounded text-xs font-semibold ${
              statusColor[status as keyof typeof statusColor] || ""
            }`}
          >
            {status?.toUpperCase()}
          </span>
        )
      },
    },
    {
      header: t("reports.columns.creationDate"),
      accessorKey: "created_at",
      cell: (info: any) => {
        const date = info.getValue()
        return (
          <span className="table-content-styles-light">
            {new Date(date).toLocaleDateString()}
          </span>
        )
      },
    },
    {
      header: t("admin.columns.actions"),
      accessorKey: "actions",
      cell: (info: any) => {
        const report = info.row.original as Report
        return (
          <div className="flex items-start justify-start">
            <ActionsMenu
              className="truncate text-[#281D1B] text-[15px] leading-5 font-normal"
              align="right"
              actions={[
                {
                  label: t("reports.download"),
                  onClick: () => handleDownloadReport(report),
                  disabled: report.status !== "success",
                },
                {
                  label: t("common.delete"),
                  onClick: () => handleDeleteReport(report),
                },
              ]}
            />
          </div>
        )
      },
    },
  ]

  return (
    <>
      <div>
        <div className="mb-9">
          <HeadingButton heading={t("reports.title")} />
        </div>

        {localError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {localError}
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
            {successMessage}
          </div>
        )}

        <div className="pt-10 lg:pt-0 flex gap-6 flex-wrap items-end justify-end mb-6">
          <div className="flex items-start gap-5 flex-wrap">
            <CustomSelect
              variant="secondary"
              placeholder={t("reports.filters.sortBy")}
              options={[
                { value: "created_at", label: "Created Date" },
                { value: "name", label: "Name" },
                { value: "status", label: "Status" },
              ]}
              value={filters.sort_by}
              onChange={(value) => {
                // Extract value if it's an event object (from CustomSelect)
                const actualValue = typeof value === 'string' 
                  ? value 
                  : (value as any).target?.value || ''
                setFilters((prev) => ({ ...prev, sort_by: actualValue, skip: 0 }))
              }}
            />
            <CustomSelect
              variant="secondary"
              placeholder={t("reports.filters.allReports")}
              options={[
                { value: "success", label: "Success" },
                { value: "error", label: "Error" },
                { value: "pending", label: "Pending" },
              ]}
              value={filters.status}
              onChange={(value) => {
                // Extract value if it's an event object (from CustomSelect)
                const actualValue = typeof value === 'string' 
                  ? value 
                  : (value as any).target?.value || ''
                setFilters((prev) => ({ ...prev, status: actualValue, skip: 0 }))
              }}
            />
            <CustomButton
              variant="secondary"
              className="max-h-[47px] max-w-[195px]"
              onClick={handleGenerateReport}
            >
              {t("reports.generateReport")}
            </CustomButton>
          </div>
        </div>

        <CustomTable
          tableName={t("reports.title")}
          columns={columns}
          className="!bg-white dark:!bg-transparent"
          data={reports}
        />

        {/* Pagination */}
        {pagination.total > pagination.limit && (
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Showing {pagination.skip + 1} to{" "}
              {Math.min(pagination.skip + pagination.limit, pagination.total)} of{" "}
              {pagination.total}
            </span>
            <div className="flex gap-2">
              <CustomButton
                variant="third"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    skip: Math.max(0, prev.skip! - prev.limit!),
                  }))
                }
                disabled={pagination.skip === 0}
              >
                Previous
              </CustomButton>
              <CustomButton
                variant="third"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    skip: prev.skip! + prev.limit!,
                  }))
                }
                disabled={
                  pagination.skip + pagination.limit >= pagination.total
                }
              >
                Next
              </CustomButton>
            </div>
          </div>
        )}
      </div>

      {generateReport && (
        <CustomDrawer
          title={t("reports.generateReport")}
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          <GenerateReport
            onSuccess={() => {
              handleDrawerClose()
              handleFetchReports()
            }}
            onCancel={handleDrawerClose}
          />
        </CustomDrawer>
      )}
    </>
  )
}

