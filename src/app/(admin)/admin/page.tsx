"use client";
import CustomTable from "@/components/common/Table/CustomTable";
import HeadingButton from "@/components/ui/heading_button";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import ActionsMenu from "@/components/common/ActionsMenu";
import { useTranslation } from "@/hooks/use-language";
import { CustomSelect } from "@/components/common/Input/CustomSelect";
import { useState, useCallback } from "react";
import CustomDrawer from "@/components/ui/CustomDrawer";
import AdminDetails from "@/components/admin/AdminDetails";
import { useTheme } from "@/hooks/use-theme";
import { useAdmins } from "@/api/hooks/useAdmins"; // 👈 assumed hook

// ===============================
// Status config (UNCHANGED)
// ===============================

type StatusType = "active" | "inactive";

const STATUS_CONFIG: Record<
  StatusType,
  { colorClass: string; bulletColor: string }
> = {
  active: {
    colorClass:
      "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]",
    bulletColor: "#30D5C8",
  },
  inactive: {
    colorClass:
      "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]",
    bulletColor: "#f40",
  },
};

export default function Admin() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { t } = useTranslation();

  // State

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [orderBy, setOrderBy] = useState<string | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<any>(undefined);

  // API call

  const { data, isLoading } = useAdmins({
    page,
    limit: pageSize,
    order_by: orderBy,
    status: statusFilter,
  });

  // Normalize API → Table

  const admins = data?.items || [];
  const totalRecords = data?.meta?.total_records || 0;

  const tableData = admins.map((admin: any) => ({
    id: admin.uuid,
    name: `${admin.first_name} ${admin.last_name}`,
    type: "Admin",
    activeSince: admin.created_at?.split("T")[0] ?? "-",
    email: admin.email,
    status: admin.is_active ? "active" : "inactive",
    original: admin,
  }));

  // Handlers

  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false);
    setSelectedUser(null);
  }, []);

  const handleViewProfile = useCallback((user: any) => {
    setSelectedUser(user.original);
    setDrawerOpen(true);
  }, []);

  const handleEdit = useCallback((user: any) => {
    console.log("Edit", user.original);
  }, []);

  const handleDelete = useCallback((user: any) => {
    console.log("Delete", user.original);
  }, []);

  // ===============================
  // Columns (UNCHANGED VISUALLY)
  // ===============================

  const columns = [
    {
      header: t("admin.columns.name"),
      accessorKey: "name",
      cell: (info: any) => {
        const name = info.getValue();
        return (
          <div className="flex items-start gap-2">
            <div className="w-10 h-10 rounded-full border border-transparent bg-gray-300 overflow-hidden flex-shrink-0 hidden sm:block">
              <img
                src={
                  info.row.original.original?.profile_picture
                    ? info.row.original.original.profile_picture
                    : "https://www.gravatar.com/avatar/?d=mp"
                }
                alt={`${name}'s avatar`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col items-start min-w-0">
              <p className="truncate text-[#281D1B] dark:text-white font-['Public_Sans'] text-[15px] font-bold leading-5">
                {name}
              </p>
              <span className="truncate text-[rgba(46,25,20,0.62)] dark:text-[#f2f2f266] text-[13px]">
                {info.row.original.original.username || "—"}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: t("admin.columns.type"),
      accessorKey: "type",
      cell: (info: any) => (
        <span className="table-content-styles-light">{t("common.admin")}</span>
      ),
    },
    {
      header: t("admin.columns.activeSince"),
      accessorKey: "activeSince",
      cell: (info: any) => (
        <span className="table-content-styles-light">{info.getValue()}</span>
      ),
    },
    {
      header: t("admin.columns.email"),
      accessorKey: "email",
      cell: (info: any) => (
        <span className="table-content-styles-light">{info.getValue()}</span>
      ),
    },
    {
      header: t("admin.columns.status"),
      accessorKey: "status",
      cell: (info: any) => {
        const status: StatusType = info.getValue();
        const config = STATUS_CONFIG[status];

        return (
          <div className="flex items-start">
            <div
              className={`${config.colorClass} flex items-center justify-center py-1.5 px-2.5 gap-2.5 rounded-2xl`}
            >
              <BulletCircleBlack
                className="w-1.5 h-1.5"
                fill={config.bulletColor}
              />
              <span className="text-inherit text-[15px] font-medium">
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: t("admin.columns.actions"),
      accessorKey: "actions",
      cell: (info: any) => (
        <div className="flex items-start justify-start">
          <ActionsMenu
            align="right"
            actions={[
              {
                label: t("common.edit"),
                onClick: () => handleEdit(info.row.original),
              },
              {
                label: t("common.delete"),
                onClick: () => handleDelete(info.row.original),
              },
              {
                label: t("users.profile"),
                onClick: () => handleViewProfile(info.row.original),
              },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="mb-9">
        <HeadingButton heading={t("admin.title")} />
      </div>

      <div className="pt-10 lg:pt-0 flex w-full gap-6 flex-wrap items-end justify-end mb-6">
        <div className="flex items-start gap-5">
          <CustomSelect
            variant="secondary"
            placeholder={t("admin.filters.status")}
            options={[
              { value: "", label: t("common.all") }, // 👈 Clear / cancel filter
              { value: "active", label: t("common.active") },
              { value: "inactive", label: t("common.inactive") },
            ]}
            onChange={(option: any) =>
              setStatusFilter(option?.target?.value || undefined)
            }
          />

          <CustomSelect
            variant="secondary"
            placeholder={t("admin.filters.sortBy")}
            options={[
              { label: "Created At Asc", value: "created_at" },
              { label: "Created At Desc", value: "-created_at" },
              { label: "Email Asc", value: "email" },
              { label: "Email Desc", value: "-email" },
              { label: "First Name Asc", value: "first_name" },
              { label: "First Name Desc", value: "-first_name" },
              { label: "Last Name Asc", value: "last_name" },
              { label: "Last Name Desc", value: "-last_name" },
            ]}
            onChange={(option: any) => setOrderBy(option?.target?.value)}
          />
        </div>
      </div>

      <CustomTable
        tableName={t("dashboard.newUpcomingUsers")}
        columns={columns}
        className="!bg-white dark:!bg-transparent"
        data={tableData}
        isPagination
        serverTotal={totalRecords}
        pageIndexProp={page - 1}
        pageSizeProp={pageSize}
        showSkeleton={isLoading}
        onPageChange={(p) => setPage(p + 1)}
        onPageSizeChange={(s) => {
          setPageSize(s);
          setPage(1);
        }}
      />

      {selectedUser && (
        <CustomDrawer
          title={t("admin.detailsTitle")}
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          <AdminDetails user={selectedUser} isDark={isDark} />
        </CustomDrawer>
      )}
    </>
  );
}
