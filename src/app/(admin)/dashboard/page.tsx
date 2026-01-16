"use client";
import CustomTable from "@/components/common/Table/CustomTable";
import DetailCard from "@/components/dashboad/DetailCard";
import Subscriptions from "@/components/dashboad/Subscriptions";
import UsersFromDifferentAreas from "@/components/dashboad/UsersFromDifferentAreas";
import UsersSummary from "@/components/dashboad/UsersSummary";
import { AdminLayout } from "@/components/layout";
import HeadingButton from "@/components/ui/heading_button";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import ActionsMenu from "@/components/common/ActionsMenu";
import { useTranslation } from "@/hooks/use-language";
import { useAnalytics } from "@/api/hooks/useDashboard";
import { ScreenLoader } from "@/components/ui/loaders";

// Dummy data for the table
const dummyData = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    subscription: "Pro",
    activeSince: "2022-01-15",
    queriesConsumed: 120,
    status: "Active",
    actions: "Edit",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    subscription: "Basic",
    activeSince: "2021-11-05",
    queriesConsumed: 85,
    status: "Suspended",
    actions: "Edit",
  },
  {
    id: 3,
    name: "Carol Young",
    email: "carol@example.com",
    subscription: "Pro",
    activeSince: "2022-06-20",
    queriesConsumed: 200,
    status: "Active",
    actions: "Edit",
  },
  {
    id: 4,
    name: "David Lee",
    email: "david@example.com",
    subscription: "Basic",
    activeSince: "2021-08-10",
    queriesConsumed: 50,
    status: "Pending",
    actions: "Edit",
  },
  {
    id: 5,
    name: "Eva Green",
    email: "eva@example.com",
    subscription: "Pro",
    activeSince: "2023-02-28",
    queriesConsumed: 95,
    status: "Active",
    actions: "Edit",
  },
];

export default function Dashboard() {
  const { t } = useTranslation();
  const { data: analyticsData, isLoading, error } = useAnalytics();

  const columns = [
    {
      header: t("dashboard.columns.name"),
      accessorKey: "name",
      cell: (info: any) => (
        <div className="flex items-start gap-2">
          <div className="w-[40px] h-[40px]  rounded-full border border-[rgba(0,0,0,0)] bg-gray-300 overflow-hidden">
            <img
              src={`https://i.pravatar.cc/150?u=${info.getValue()}`}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="overflow-hidden text-ellipsis text-[#281D1B] font-['Public_Sans'] text-[15px] font-bold leading-[20px] tracking-[-0.075px] self-stretch line-clamp-1">
              {info.getValue()}
            </p>
            <span className="overflow-hidden text-ellipsis text-[rgba(46,25,20,0.62)] font-['Public_Sans'] text-[13px] font-normal leading-[16px] tracking-[-0.065px]">
              {info.getValue()}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: t("dashboard.columns.subscription"),
      accessorKey: "subscription",
      cell: (info: any) => (
        <p className="table-content-styles">{info.getValue()}</p>
      ),
    },
    {
      header: t("dashboard.columns.activeSince"),
      accessorKey: "activeSince",
      cell: (info: any) => {
        return (
          <span className={`table-content-styles`}>{info.getValue()}</span>
        );
      },
    },
    {
      header: t("dashboard.columns.queriesConsumed"),
      accessorKey: "queriesConsumed",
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
        let colorClass = "";
        let bulletColor = "";
        const status = info.getValue();
        if (status === "Active") {
          colorClass =
            "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]";
          bulletColor = "#30D5C8";
        } else if (status === "Suspended") {
          colorClass =
            "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]";
          bulletColor = "#f40";
        } else {
          colorClass =
            "text-[var(--Color-Text-Text-Info)] bg-[var(--Color-Surface-Surface-Info)]";
          bulletColor = "rgba(255,108,80,0.9)";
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

  if (isLoading) {
    return <ScreenLoader />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-red-500">Failed to load analytics data</p>
      </div>
    );
  }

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
        />
        <DetailCard
          Title={t("dashboard.activeUsers")}
          Value={
            analyticsData?.overall_metrics.active_users.toLocaleString() || "0"
          }
          Percentage="-5%"
        />
        <DetailCard
          Title={t("dashboard.totalQueries")}
          Value={
            analyticsData?.overall_metrics.total_queries.toLocaleString() || "0"
          }
          Percentage="-5%"
        />
        <DetailCard
          Title={t("dashboard.subscriptions")}
          Value={
            analyticsData?.overall_metrics.active_subscriptions.toLocaleString() ||
            "0"
          }
          Percentage="+5%"
        />
      </div>

      {/* Grid for Last Three Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        {/* First Grid Data  */}
        <div className="flex flex-col gap-5">
          <UsersSummary
            userMetrics={analyticsData?.user_metrics}
            activeUsers={
              analyticsData?.overall_metrics.active_users.toLocaleString() ||
              "0"
            }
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
        data={dummyData}
      />
    </>
  );
}
