"use client"

import React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"

type TablePaginationProps = {
  total: number
  pageIndex: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  simple?: boolean
}

export default function TablePagination({
  total,
  pageIndex,
  pageSize,
  onPageChange,
  onPageSizeChange,
  simple = false,
}: TablePaginationProps) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  // Simple variant
  if (simple) {
    const start = total === 0 ? 0 : pageIndex * pageSize + 1
    const end = Math.min((pageIndex + 1) * pageSize, total)

    const textClass = isDark ? "text-white" : "text-black"
    const selectClass = isDark
      ? "bg-gray-800 text-white border-gray-700"
      : "bg-white text-black border-gray-300"

    return (
      <div className="flex flex-col sm:flex-row items-center justify-end gap-2 sm:gap-4 mt-4">
        <div className="flex items-center justify-center gap-2">
          <span className={`text-sm whitespace-nowrap ${textClass}`}>Rows per page</span>
          <select
            value={pageSize}
            onChange={(e) => {
              onPageSizeChange(Number(e.target.value))
              onPageChange(0)
            }}
            className={`rounded border px-2 py-1 ${selectClass}`}
            aria-label="Rows per page"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <div className={`text-sm whitespace-nowrap ${textClass}`}>
          {total === 0 ? (
            <>0 of 0</>
          ) : start === 1 && end === total ? (
            <>{total} of {total}</>
          ) : (
            <>{start}-{end} of {total}</>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            className={`btn btn-ghost ${isDark ? "text-white" : "text-black"}`}
            onClick={() => onPageChange(Math.max(0, pageIndex - 1))}
            disabled={pageIndex === 0}
            aria-label="Previous page"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className={`btn btn-ghost ${isDark ? "text-white" : "text-black"}`}
            onClick={() => onPageChange(Math.min(totalPages - 1, pageIndex + 1))}
            disabled={pageIndex >= totalPages - 1}
            aria-label="Next page"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    )
  }

  // Full variant
  const textClass = isDark ? "text-white" : "text-black"
  const selectClass = isDark
    ? "bg-gray-800 text-white border-gray-700"
    : "bg-white text-black border-gray-300"

  return (
    <div className={`pagination-container mt-6 ${isDark ? "dark" : ""}`}>
      <div className="pagination-info">
        {total === 0 ? (
          <span className={`app-text ${textClass}`}>No results</span>
        ) : (
          <span className={`app-text ${textClass}`}>
            Showing <strong>{pageIndex * pageSize + 1}</strong> to <strong>{Math.min((pageIndex + 1) * pageSize, total)}</strong> of <strong>{total}</strong>
          </span>
        )}
      </div>

      <div className="pagination-controls flex flex-wrap items-center gap-2 mt-2">
        <div className="pagination-group flex gap-1">
          <button className={`pagination-link ${textClass}`} onClick={() => onPageChange(0)} disabled={pageIndex === 0}>First</button>
          <button className={`pagination-link ${textClass}`} onClick={() => onPageChange(Math.max(0, pageIndex - 1))} disabled={pageIndex === 0}>Prev</button>
        </div>

        <div className="pagination-pages flex gap-1" role="navigation" aria-label="Pagination">
          {Array.from({ length: totalPages }).map((_, i) => {
            if (Math.abs(i - pageIndex) > 2) return null
            return (
              <button
                key={i}
                className={`pagination-button ${i === pageIndex ? "active" : ""} ${textClass}`}
                onClick={() => onPageChange(i)}
                aria-current={i === pageIndex ? 'page' : undefined}
              >
                {i + 1}
              </button>
            )
          })}
        </div>

        <div className="pagination-group flex gap-1">
          <button className={`pagination-link ${textClass}`} onClick={() => onPageChange(Math.min(totalPages - 1, pageIndex + 1))} disabled={pageIndex >= totalPages - 1}>Next</button>
          <button className={`pagination-link ${textClass}`} onClick={() => onPageChange(Math.max(0, totalPages - 1))} disabled={pageIndex >= totalPages - 1}>Last</button>
        </div>

        <div className="pagination-select">
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className={`input rounded px-2 py-1 ${selectClass}`}
            aria-label="Rows per page"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>
    </div>
  )
}
