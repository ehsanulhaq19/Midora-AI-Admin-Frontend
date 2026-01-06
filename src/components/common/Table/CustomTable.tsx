"use client";

import { useMemo } from "react";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { CustomSelect } from "../Input/CustomSelect";

type CustomTableProps = {
  tableName?: string;
  columns?: ColumnDef<any, any>[];
  data?: any[];
  className?: string;
};

export default function CustomTable({
  tableName = "New Users",
  columns,
  data,
  className,
}: CustomTableProps) {
  // Fallback demo data if none provided
  const fallbackData = useMemo(
    () =>
      [
        { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin" },
        { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor" },
        { id: 3, name: "Carol Young", email: "carol@example.com", role: "Viewer" },
        { id: 4, name: "David Lee", email: "david@example.com", role: "Editor" },
      ],
    []
  );

  const fallbackColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: "Name",
        accessorKey: "name",
        cell: (info) => String(info.getValue() ?? ""),
      },
      {
        header: "Email",
        accessorKey: "email",
        cell: (info) => String(info.getValue() ?? ""),
      },
      {
        header: "Role",
        accessorKey: "role",
        cell: (info) => String(info.getValue() ?? ""),
      },
      {
        header: "Role2",
        accessorKey: "role",
        cell: (info) => String(info.getValue() ?? ""),
      },
      {
        header: "Role3",
        accessorKey: "role",
        cell: (info) => String(info.getValue() ?? ""),
      },
    ],
    []
  );

  const table = useReactTable({
    data: (data ?? fallbackData) as any[],
    columns: (columns ?? fallbackColumns) as ColumnDef<any, any>[],
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className={`p-6 bg-[color:var(--tokens-color-surface-surface-neutral)] rounded-2xl ${className ?? ""}`}>
      <div className="flex w-full items-start justify-between mb-4">
        <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
          {tableName}
        </p>
        <CustomSelect options={[{ value: "last7days", label: "Last 7 days" }]} />
      </div>

      <div className="w-full overflow-x-auto">
        <table className="table-root">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="table-header-row">
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="table-header-cell table-cell-pad text-left">
                    {header.isPlaceholder ? null : (
                      <span className="truncate block" title={String(header.column.columnDef.header ?? "")}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="table-row">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="table-body-cell table-cell-pad">
                    <span className="truncate block" title={String(cell.getValue() ?? "")}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
