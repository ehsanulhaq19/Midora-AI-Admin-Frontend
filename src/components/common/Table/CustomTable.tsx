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

  const headerCount = table.getHeaderGroups()[0]?.headers.length ?? 0;

  const gridTemplateColumns =
    headerCount > 2
      ? `220px repeat(${Math.max(0, headerCount - 2)}, 1fr) 120px`
      : headerCount === 2
      ? "1fr 120px"
      : "1fr";

  return (
    <div className={`p-6 bg-[color:var(--tokens-color-surface-surface-neutral)] rounded-2xl ${className ?? ""}`}>
      <div className="flex w-full items-start justify-between mb-4">
        <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
          {tableName}
        </p>
        <CustomSelect options={[{ value: "last7days", label: "Last 7 days" }]} />
      </div>

      <div className="w-full overflow-x-auto">
        <table className="table-root  min-w-max">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="table-header-row"
                style={{ display: "grid", gridTemplateColumns, gap: "8px", alignItems: "center" }}
              >
                {headerGroup.headers.map((header, idx) => (
                  <th
                    key={header.id}
                    className="table-header-cell table-cell-pad text-left"
                    style={{
                      display: "block",
                      ...(idx === headerCount - 1
                        ? { justifySelf: "start", textAlign: "left", paddingLeft: 16 }
                        : {}),
                    }}
                  >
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
              <tr key={row.id} className="table-row" style={{ display: "grid", gridTemplateColumns, gap: "8px", alignItems: "center" }}>
                {row.getVisibleCells().map((cell, idx) => (
                  <td
                    key={cell.id}
                    className="table-body-cell table-cell-pad"
                    // Left-align the action trigger but offset it by the same left padding
                    style={{
                      display: "block",
                      ...(idx === headerCount - 1 ? { justifySelf: "start", textAlign: "left", paddingLeft: 16 } : {}),
                    }}
                  >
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
