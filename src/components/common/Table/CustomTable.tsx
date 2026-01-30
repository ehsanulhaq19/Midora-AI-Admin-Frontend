"use client";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import TablePagination from "./TablePagination";
import { CustomSelect } from "../Input/CustomSelect";
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useTheme } from "@/hooks/use-theme";
import { useMediaQuery } from "react-responsive";

type CustomTableProps = {
  tableName?: string;
  columns?: ColumnDef<any, any>[];
  data?: any[];
  noPadding?: boolean;
  showTableName?: boolean;
  showBottomBorder?: boolean;
  className?: string;
  isPagination?: boolean;
  initialPageSize?: number;
  showSkeleton?: boolean;
  // Server-side pagination props
  serverTotal?: number;
  pageIndexProp?: number; // zero-based
  pageSizeProp?: number;
  onPageChange?: (pageIndex: number) => void; // zero-based
  onPageSizeChange?: (pageSize: number) => void;
  paginationTextFirst?: boolean;
};

export default function CustomTable({
  tableName = "New Users",
  showTableName = false,
  showBottomBorder = true,
  showSkeleton = false,
  noPadding = false,
  columns,
  data,
  className,
  isPagination = false,
  initialPageSize = 1,
  // server-side pagination props (may be undefined)
  serverTotal,
  pageIndexProp,
  pageSizeProp,
  onPageChange,
  onPageSizeChange,
}: CustomTableProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const isMobile = useMediaQuery({ maxWidth: 768 });

  // Pagination state (client-side)
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(initialPageSize);

  const safeData = (data ?? []) as any[];

  const serverMode =
    typeof pageIndexProp === "number" ||
    typeof pageSizeProp === "number" ||
    typeof serverTotal === "number";

  const effectivePageIndex = pageIndexProp ?? pageIndex;
  const effectivePageSize = pageSizeProp ?? pageSize;

  const paginatedData = React.useMemo(() => {
    if (!isPagination) return safeData;
    if (serverMode) return safeData;
    const start = pageIndex * pageSize;
    return safeData.slice(start, start + pageSize);
  }, [safeData, pageIndex, pageSize, isPagination, serverMode]);

  const table = useReactTable({
    data: paginatedData as any[],
    columns: columns as ColumnDef<any, any>[],
    getCoreRowModel: getCoreRowModel(),
  });

  const headerCount = table.getHeaderGroups()[0]?.headers.length ?? 0;

  const gridTemplateColumns = React.useMemo(() => {
    if (isMobile) {
      // First column + Actions only
      return "280px 120px";
    }

    if (headerCount > 2)
      return `280px repeat(${Math.max(0, headerCount - 2)}, minmax(200px, 1fr)) 120px`; // first column 280px

    if (headerCount === 2) return "minmax(200px, 1fr) 120px";

    return "minmax(200px, 1fr)";
  }, [headerCount, isMobile]);

  // Skeleton styles for dark mode
  const skeletonBaseColor = isDark ? "#2C2C2C" : "#E0E0E0";
  const skeletonHighlightColor = isDark ? "#3A3A3A" : "#F5F5F5";

  return (
    <div
      className={`${
        showBottomBorder ? "p-1" : noPadding ? "p-0" : "p-6"
      } bg-[color:var(--tokens-color-surface-surface-neutral)] rounded-2xl ${
        className ?? ""
      }`}
    >
      {showTableName && (
        <div className="flex w-full items-start justify-between mb-4">
          <p
            className={`overflow-hidden text-ellipsis whitespace-nowrap text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Poppins'] text-[24px] font-normal leading-[24px] tracking-[-1.2px] ${
              isDark ? "dark:text-[var(--Color-Text-Text-Neutral,#FFF)]" : ""
            }`}
          >
            {tableName}
          </p>
          <CustomSelect
            defaultValue={"last7days"}
            options={[{ value: "last7days", label: "Last 7 days" }]}
          />
        </div>
      )}

      <div
        className={`w-full ${isMobile ? "overflow-x-hidden" : "overflow-x-auto"}`}
      >
        <table className="table-root  min-w-max">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="table-header-row"
                style={{
                  display: "grid",
                  gridTemplateColumns,
                  gap: "8px",
                  alignItems: "center",
                }}
              >
                {headerGroup.headers.map((header, idx) => {
                  // MOBILE: show only first + last (Actions) column
                  if (isMobile && idx !== 0 && idx !== headerCount - 1)
                    return null;

                  return (
                    <th
                      key={header.id}
                      className={`table-header-cell table-cell-pad text-left ${
                        isDark
                          ? "dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
                          : ""
                      }`}
                      style={{
                        display: "block",
                        ...(idx === headerCount - 1
                          ? {
                              justifySelf: showBottomBorder ? "end" : "start",
                              textAlign: "left",
                              paddingLeft: 16,
                            }
                          : {}),
                      }}
                    >
                      {header.isPlaceholder ? null : (
                        <span
                          className="truncate block"
                          title={String(header.column.columnDef.header ?? "")}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                        </span>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {showSkeleton ? (
              Array.from({
                length: isPagination
                  ? effectivePageSize
                  : Math.max(5, headerCount || 1),
              }).map((_, rIdx) => (
                <tr
                  key={`skeleton-${rIdx}`}
                  className="table-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns,
                    gap: "8px",
                    alignItems: "center",
                    borderBottom: showBottomBorder
                      ? "1px solid var(--Color-Border-Border-Inactive, rgba(41, 50, 65, 0.10))"
                      : undefined,
                  }}
                >
                  {Array.from({ length: Math.max(1, headerCount) }).map(
                    (_, cIdx) => (
                      <td
                        key={`skeleton-cell-${rIdx}-${cIdx}`}
                        className="table-body-cell table-cell-pad"
                        style={{
                          display: "block",
                          paddingTop: showBottomBorder ? 30 : undefined,
                          paddingBottom: showBottomBorder ? 30 : undefined,
                          ...(cIdx === headerCount - 1
                            ? {
                                justifySelf: showBottomBorder ? "end" : "start",
                                textAlign: "left",
                                paddingLeft: 16,
                              }
                            : {}),
                        }}
                      >
                        <Skeleton
                          height={16}
                          baseColor={skeletonBaseColor}
                          highlightColor={skeletonHighlightColor}
                        />
                      </td>
                    ),
                  )}
                </tr>
              ))
            ) : paginatedData.length === 0 ? (
              <tr
                className="table-row"
                style={{
                  display: "block",
                }}
              >
                <td
                  colSpan={headerCount}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "200px", // adjust as needed
                    textAlign: "center",
                  }}
                >
                  <div className="text-gray-500 dark:text-gray-400 text-lg font-medium">
                    No data available
                  </div>
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="table-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns,
                    gap: "8px",
                    alignItems: "center",
                    borderBottom: showBottomBorder
                      ? "1px solid var(--Color-Border-Border-Inactive, rgba(41, 50, 65, 0.10))"
                      : undefined,
                  }}
                >
                  {row.getVisibleCells().map((cell, idx) => {
                    // MOBILE: show only first + last (Actions) column
                    if (isMobile && idx !== 0 && idx !== headerCount - 1)
                      return null;

                    return (
                      <td
                        key={cell.id}
                        className={`table-body-cell table-cell-pad ${
                          isDark
                            ? "dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
                            : ""
                        }`}
                        style={{
                          display: "block",
                          paddingTop: showBottomBorder ? 30 : undefined,
                          paddingBottom: showBottomBorder ? 30 : undefined,
                          ...(idx === headerCount - 1
                            ? {
                                justifySelf: showBottomBorder ? "end" : "start",
                                textAlign: "left",
                                paddingLeft: 16,
                              }
                            : {}),
                        }}
                      >
                        <span
                          className="truncate block"
                          title={String(cell.getValue() ?? "")}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {isPagination && (
        <TablePagination
          total={serverTotal ?? safeData.length}
          pageIndex={effectivePageIndex}
          pageSize={effectivePageSize}
          onPageChange={(p) => {
            if (onPageChange) onPageChange(p);
            else setPageIndex(p);
          }}
          onPageSizeChange={(s) => {
            if (onPageSizeChange) onPageSizeChange(s);
            else {
              setPageSize(s);
              setPageIndex(0);
            }
          }}
          simple={true}
        />
      )}
    </div>
  );
}
