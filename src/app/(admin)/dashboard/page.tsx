"use client";
import React from "react";
import CustomTable from "@/components/common/Table/CustomTable";
import DetailCard from "@/components/dashboad/DetailCard";
import Subscriptions from "@/components/dashboad/Subscriptions";
import UsersFromDifferentAreas from "@/components/dashboad/UsersFromDifferentAreas";
import UsersSummary from "@/components/dashboad/UsersSummary";
import HeadingButton from "@/components/ui/heading_button";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import ActionsMenu from "@/components/common/ActionsMenu";
import { useTranslation } from "@/hooks/use-language";
import { useAnalytics } from "@/api/hooks/useDashboard";
import { ScreenLoader } from "@/components/ui/loaders";
import { useUsers } from "@/api/hooks/useUsers";

// Client-shaped dummy data (matches table columns / API shape)
const clientDummyData = [
  {
    uuid: "user-1",
    first_name: "Alice",
    last_name: "Johnson",
    username: "alicej",
    email: "alice@example.com",
    active_plan: "Pro",
    active_since: "2022-01-15T10:00:00Z",
    total_queries_consumed: 120,
    is_active: true,
    is_verified: true,
  },
  {
    uuid: "user-2",
    first_name: "Bob",
    last_name: "Smith",
    username: "bobsmith",
    email: "bob@example.com",
    active_plan: "Basic",
    active_since: "2021-11-05T08:30:00Z",
    total_queries_consumed: 85,
    is_active: false,
    is_verified: true,
  },
  {
    uuid: "user-3",
    first_name: "Carol",
    last_name: "Young",
    username: "caroly",
    email: "carol@example.com",
    active_plan: "Pro",
    active_since: "2022-06-20T12:15:00Z",
    total_queries_consumed: 200,
    is_active: true,
    is_verified: true,
  },
  {
    uuid: "user-4",
    first_name: "David",
    last_name: "Lee",
    username: "davidl",
    email: "david@example.com",
    active_plan: "Basic",
    active_since: "2021-08-10T09:00:00Z",
    total_queries_consumed: 50,
    is_active: true,
    is_verified: false,
  },
  {
    uuid: "user-5",
    first_name: "Eva",
    last_name: "Green",
    username: "evag",
    email: "eva@example.com",
    active_plan: "Pro",
    active_since: "2023-02-28T14:20:00Z",
    total_queries_consumed: 95,
    is_active: true,
    is_verified: true,
  },
];

export default function Dashboard() {
  const { t } = useTranslation();
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const {
    data: analyticsData,
    isLoading: isLoadingAnalytics,
    error,
  } = useAnalytics();
  const { data, isLoading: isLoadingUsers } = useUsers({
    page,
    limit: pageSize,
    order_by: "-created_at",
    last7days: true,
  });

  // show inline skeletons while analytics load (no full-screen replacement)

  const columns = [
    {
      header: t("users.columns.name"),
      accessorKey: "first_name", // or any existing key, just needed for sorting
      cell: (info: any) => {
        const { first_name, last_name, username } = info.row.original;

        const fullName = [first_name, last_name].filter(Boolean).join(" ");

        return (
          <div className="flex items-start gap-2">
            <div className="w-[40px] h-[40px] rounded-full bg-gray-300 overflow-hidden hidden sm:block">
              <img
                src={`https://i.pravatar.cc/150?u=${username}`}
                alt={fullName}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col items-start">
              <p className="overflow-hidden text-ellipsis text-[#281D1B] font-['Public_Sans'] text-[15px] font-bold leading-[20px] tracking-[-0.075px] line-clamp-1 dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
                {fullName}
              </p>

              <span className="overflow-hidden text-ellipsis text-[rgba(46,25,20,0.62)] font-['Public_Sans'] text-[13px] font-normal leading-[16px] tracking-[-0.065px] dark:text-[#f2f2f266]">
                @{username}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: t("dashboard.columns.subscription"),
      accessorKey: "active_plan",
      cell: (info: any) => (
        <p className="table-content-styles">{info.getValue() || "-"}</p>
      ),
    },
    {
      header: t("dashboard.columns.activeSince"),
      accessorKey: "active_since",
      cell: (info: any) => {
        const value = info.getValue();
        return (
          <span className="table-content-styles">
            {value ? value.split("T")[0] : "-"}
          </span>
        );
      },
    },
    {
      header: t("dashboard.columns.queriesConsumed"),
      accessorKey: "total_queries_consumed",
      cell: (info: any) => {
        return (
          <span className={`table-content-styles`}>{info.getValue()}</span>
        );
      },
    },
    {
      header: t("dashboard.columns.status"),
      accessorKey: "status",
      cell: (info: any) => {
        const { is_active, is_verified } = info.row.original;
        let colorClass = "";
        let bulletColor = "";
        let status = "";
        if (is_active === true && is_verified === true) {
          colorClass =
            "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]";
          bulletColor = "#30D5C8";
          status = "Active";
        } else if (is_active === false) {
          colorClass =
            "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]";
          bulletColor = "#f40";
          status = "Suspended";
        } else if (is_verified === false) {
          colorClass =
            "text-[var(--Color-Text-Text-Info)] bg-[var(--Color-Surface-Surface-Info)]";
          bulletColor = "rgba(255,108,80,0.9)";
          status = "Pending";
        }

        return (
          <div className={`flex items-start `}>
            <div
              className={`${colorClass} flex items-center justify-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] gap-[10px] rounded-2xl`}
            >
              <BulletCircleBlack
                className="w-[6px] h-[6px]"
                fill={bulletColor}
              />
              <span
                className={`text-inherit overflow-hidden  text-center text-ellipsis font-['Public_Sans'] text-[15px] font-medium leading-[20px]`}
              >
                {status}
              </span>{" "}
            </div>
          </div>
        );
      },
    },
    {
      header: t("dashboard.columns.actions"),
      accessorKey: "actions",
      cell: (info: any) => {
        return (
          <div className="flex items-start justify-start">
            <ActionsMenu
              className="overflow-hidden truncate text-[#281D1B] text-[15px] leading-[20px] font-normal"
              align="right"
              actions={[
                {
                  label: t("common.edit"),
                  onClick: () => console.log("Edit", info.row.original),
                },
                {
                  label: t("common.delete"),
                  onClick: () => console.log("Delete", info.row.original),
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-red-500">Failed to load analytics data</p>
      </div>
    );
  }

  const tableData = data?.items || [];

  return (
    <>
      {/* Your page content here */}
      <div className="mb-[36px]">
        <HeadingButton />
      </div>

      {/* Key Metrics */}
      <p
        className="
        mb-[24px]
    w-full
    [font-family:'Poppins',Helvetica]
    text-[20px]
    dark:text-[color:var(----tokens-color-text-text-primary)]
    font-semibold
    leading-[20px]
    tracking-[-1px]
  "
      >
        {t("dashboard.keyMetrics")}
      </p>

      {/* Detail Cards */}
      <div className="flex  flex-wrap items-start gap-6 mb-6 ">
        <DetailCard
          Title={t("dashboard.totalUsers")}
          Value={
            analyticsData?.overall_metrics.total_users.toLocaleString() || "0"
          }
          Percentage="+5%"
          loading={isLoadingAnalytics}
        />
        <DetailCard
          Title={t("dashboard.activeUsers")}
          Value={
            analyticsData?.overall_metrics.active_users.toLocaleString() || "0"
          }
          Percentage="-5%"
          loading={isLoadingAnalytics}
        />
        <DetailCard
          Title={t("dashboard.totalQueries")}
          Value={
            analyticsData?.overall_metrics.total_queries.toLocaleString() || "0"
          }
          Percentage="-5%"
          loading={isLoadingAnalytics}
        />
        <DetailCard
          Title={t("dashboard.subscriptions")}
          Value={
            analyticsData?.overall_metrics.active_subscriptions.toLocaleString() ||
            "0"
          }
          Percentage="+5%"
          loading={isLoadingAnalytics}
        />
      </div>

      {/* Grid for Last Three Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        {/* First Grid Data  */}
        <div className="flex flex-col gap-5">
          <UsersSummary
            userMetrics={analyticsData?.user_metrics}
            activeUsers={analyticsData?.overall_metrics.active_users.toLocaleString()}
            loading={isLoadingAnalytics}
          />
          <Subscriptions />
        </div>
        <UsersFromDifferentAreas />
      </div>

      {/* Table */}
      <CustomTable
        tableName={t("dashboard.newUpcomingUsers")}
        columns={columns}
        showTableName={true}
        showBottomBorder={false}
        showSkeleton={isLoadingUsers}
        isPagination={true}
        data={tableData}
        serverTotal={data?.meta?.total}
        pageIndexProp={page - 1}
        pageSizeProp={pageSize}
        onPageChange={(p) => setPage(p + 1)}
        onPageSizeChange={(s) => {
          setPageSize(s);
          setPage(1);
        }}
      />
    </>
  );
}
