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

interface AdminUser {
  id: number;
  name: string;
  type: "Admin" | "User" | "Moderator";
  activeSince: string;
  email: string;
  status: "Paid" | "Unpaid" | "Abusive";
  actions: string;
}

type StatusType = AdminUser["status"];

// Status configuration
const STATUS_CONFIG: Record<
  StatusType,
  { colorClass: string; bulletColor: string }
> = {
  Paid: {
    colorClass:
      "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]",
    bulletColor: "#30D5C8",
  },
  Abusive: {
    colorClass:
      "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]",
    bulletColor: "#f40",
  },
  Unpaid: {
    colorClass:
      "text-[var(--Color-Text-Text-Info)] bg-[var(--Color-Surface-Surface-Info)]",
    bulletColor: "rgba(255,108,80,0.9)",
  },
};

// Dummy data for the table
const dummyData: AdminUser[] = [
  {
    id: 1,
    name: "Alice Johnson",
    type: "Admin",
    activeSince: "2022-01-15",
    email: "alice@example.com",
    status: "Unpaid",
    actions: "Edit",
  },
  {
    id: 2,
    name: "Bob Smith",
    type: "Admin",
    activeSince: "2022-03-20",
    email: "bob@example.com",
    status: "Paid",
    actions: "Edit",
  },
  {
    id: 3,
    name: "Carol White",
    type: "Admin",
    activeSince: "2022-05-10",
    email: "carol@example.com",
    status: "Abusive",
    actions: "Edit",
  },
  {
    id: 4,
    name: "David Brown",
    type: "Admin",
    activeSince: "2023-01-05",
    email: "david@example.com",
    status: "Paid",
    actions: "Edit",
  },
];

export default function Admin() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);

  // Memoized handlers
  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const handleViewProfile = useCallback((user: AdminUser) => {
    setSelectedUser(user);
    setDrawerOpen(true);
  }, []);

  const handleEdit = useCallback((user: AdminUser) => {
    console.log("Edit", user);
  }, []);

  const handleDelete = useCallback((user: AdminUser) => {
    console.log("Delete", user);
  }, []);

  const columns = [
    {
      header: t("admin.columns.name"),
      accessorKey: "name",
      cell: (info: any) => {
        const name = info.getValue();
        return (
          <div className="flex items-start gap-2">
            <div className="w-10 h-10 rounded-full border border-transparent bg-gray-300 overflow-hidden flex-shrink-0">
              <img
                src={`https://i.pravatar.cc/150?u=${info.row.original.id}`}
                alt={`${name}'s avatar`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col items-start min-w-0">
              <p className="truncate text-[#281D1B] dark:text-white font-['Public_Sans'] text-[15px] font-bold leading-5 tracking-[-0.075px] w-full">
                {name}
              </p>
              <span className="truncate text-[rgba(46,25,20,0.62)] dark:text-[#f2f2f266] font-['Public_Sans'] text-[13px] font-normal leading-4 tracking-[-0.065px] w-full">
                {info.row.original.email}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: t("admin.columns.type"),
      accessorKey: "type",
      cell: (info: any) => {
        const type = info.getValue();
        const translatedType = type === "Admin" ? t("common.admin") : type;
        return (
          <span className="table-content-styles-light">{translatedType}</span>
        );
      },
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
        const config = STATUS_CONFIG[status] || STATUS_CONFIG.Unpaid;

        return (
          <div className="flex items-start">
            <div
              className={`${config.colorClass} flex items-center justify-center py-1.5 px-2.5 gap-2.5 rounded-2xl`}
            >
              <BulletCircleBlack
                className="w-1.5 h-1.5"
                fill={config.bulletColor}
              />
              <span className="text-inherit text-center font-['Public_Sans'] text-[15px] font-medium leading-5">
                {status}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: t("admin.columns.actions"),
      accessorKey: "actions",
      cell: (info: any) => {
        const user = info.row.original as AdminUser;
        return (
          <div className="flex items-start justify-start">
            <ActionsMenu
              className="truncate text-[#281D1B] text-[15px] leading-5 font-normal"
              align="right"
              actions={[
                {
                  label: t("common.edit"),
                  onClick: () => handleEdit(user),
                },
                {
                  label: t("common.delete"),
                  onClick: () => handleDelete(user),
                },
                {
                  label: t("users.profile"),
                  onClick: () => handleViewProfile(user),
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div>
        <div className="mb-9">
          <HeadingButton heading={t("admin.title")} />
        </div>

        <div className="pt-10 lg:pt-0 flex w-full gap-6 flex-wrap items-end justify-end mb-6">
          <div className="flex items-start gap-5">
            <CustomSelect
              variant="secondary"
              defaultValue={"last7days"}
              options={[
                { value: "last7days", label: "All Admin" },
              ]}
            />
            <CustomSelect
              variant="secondary"
              placeholder={t("admin.filters.sortBy")}
              options={[
                { value: "last7days", label: "Last 7 Days" },
              ]}
            />
          </div>
        </div>

        <CustomTable
          tableName={t("dashboard.newUpcomingUsers")}
          columns={columns}
          className="!bg-white dark:!bg-transparent"
          data={dummyData}
        />
      </div>

      {selectedUser && (
        <CustomDrawer
          title={t("admin.detailsTitle")}
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          {selectedUser && <AdminDetails user={selectedUser} isDark={isDark} />}
        </CustomDrawer>
      )}
    </>
  );
}
