"use client";
import CustomTable from "@/components/common/Table/CustomTable";
import HeadingButton from "@/components/ui/heading_button";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import ActionsMenu from "@/components/common/ActionsMenu";
import { useTranslation } from "@/hooks/use-language";
import DetailsCard from "@/components/users/DetailsCard";
import { CustomSelect } from "@/components/common/Input/CustomSelect";
import { useState } from "react";
import UserProfileModal from "@/components/users/UserProfileModal";

// Dummy data for the table
const dummyData = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    subscription: "Pro",
    activeSince: "2022-01-15",
    queriesConsumed: 120,
    status: "Unpaid",
    plan: "Lite",
    actions: "Edit",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    subscription: "Basic",
    activeSince: "2021-11-05",
    queriesConsumed: 85,
    status: "Abusive",
    plan: "Custom",
    actions: "Edit",
  },
  {
    id: 3,
    name: "Carol Young",
    email: "carol@example.com",
    subscription: "Pro",
    activeSince: "2022-06-20",
    queriesConsumed: 200,
    status: "Paid",
    plan: "Power",
    actions: "Edit",
  },
  {
    id: 4,
    name: "David Lee",
    email: "david@example.com",
    subscription: "Basic",
    activeSince: "2021-08-10",
    queriesConsumed: 50,
    status: "Paid",
    plan: "Power Plus",
    actions: "Edit",
  },
  {
    id: 5,
    name: "Eva Green",
    email: "eva@example.com",
    subscription: "Pro",
    activeSince: "2023-02-28",
    queriesConsumed: 95,
    status: "Paid",
    plan: "Power Plus",
    actions: "Edit",
  },
];

export default function Users() {
  const { t } = useTranslation();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const columns = [
    {
      header: t("users.columns.name"),
      accessorKey: "name",
      cell: (info: any) => (
        <div className="flex items-start gap-2">
          <div className="w-[40px] h-[40px]  rounded-full border border-[rgba(0,0,0,0)] bg-gray-300 overflow-hidden  hidden sm:block">
            <img
              src={`https://i.pravatar.cc/150?u=${info.getValue()}`}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="overflow-hidden text-ellipsis text-[#281D1B] font-['Public_Sans'] text-[15px] font-bold leading-[20px] tracking-[-0.075px] self-stretch line-clamp-1 dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {info.getValue()}
            </p>
            <span className="overflow-hidden text-ellipsis text-[rgba(46,25,20,0.62)] font-['Public_Sans'] text-[13px] font-normal leading-[16px] tracking-[-0.065px] dark:text-[#f2f2f266]">
              {info.getValue()}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: t("users.columns.subscription"),
      accessorKey: "subscription",
      cell: (info: any) => (
        <p className="table-content-styles-light">{info.getValue()}</p>
      ),
    },
    {
      header: t("users.columns.activeSince"),
      accessorKey: "activeSince",
      cell: (info: any) => {
        return (
          <span className={`table-content-styles-light`}>
            {info.getValue()}
          </span>
        );
      },
    },
    {
      header: t("users.columns.queriesConsumed"),
      accessorKey: "queriesConsumed",
      cell: (info: any) => {
        return (
          <span className={`table-content-styles-light`}>
            {info.getValue()}
          </span>
        );
      },
    },
    {
      header: t("users.columns.status"),
      accessorKey: "status",
      cell: (info: any) => {
        let colorClass = "";
        let bulletColor = "";
        const status = info.getValue();
        if (status === "Paid") {
          colorClass =
            "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]";
          bulletColor = "#30D5C8";
        } else if (status === "Abusive") {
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
      header: t("users.columns.plan"),
      accessorKey: "plan",
      cell: (info: any) => {
        let colorClass = "";
        let bulletColor = "";
        const status = info.getValue();
        if (status === "Lite") {
          colorClass =
            "text-[var(--Color-Text-Text-Brand,#6B4392)] bg-[var(--Color-Surface-Surface-Accent)]";
          bulletColor = "#6B4392";
        } else if (status === "Custom") {
          colorClass =
            "text-[var(--Color-Text-Text-Secondary,#1F1740)] bg-[var(--Color-Surface-Surface-Button-Inactive)]";
          bulletColor = "#1F1740";
        } else if (status === "Power") {
          colorClass =
            "text-[#E28F00] bg-[var(--Color-Surface-Surface-Warning)]";
          bulletColor = "#E28F00";
        } else {
          colorClass =
            "text-[var(--Color-Text-Text-Info,#ff6c50e6)] bg-[var(--Color-Surface-Surface-Info)]";
          bulletColor = "#ff6c50e6";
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
      header: t("users.columns.actions"),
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
                {
                  label: t("users.profile"),
                  onClick: () => {
                    setSelectedUser(info.row.original);
                    setIsProfileModalOpen(true);
                    // onClick: () => console.log("Profile", info.row.original);
                  },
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
      {/* Your page content here */}

      {!isProfileModalOpen && (
        <div>
          {" "}
          <div className="mb-[36px]">
            <HeadingButton heading={t("users.title")} />
          </div>
          <div className="pt-10 lg:pt-0 flex w-full gap-6 flex-wrap items-start justify-between mb-6">
            {/* Cards container */}
            <div className="flex gap-6 flex-wrap flex-1">
              <DetailsCard
                title={t("users.cards.paidUsers")}
                titleColor="var(--Color-Text-Text-Success, #30D5C8)"
              />
              <DetailsCard
                title={t("users.cards.unpaidUsers")}
                titleColor="var(--Color-Text-Text-Brand, #6B4392)"
              />
              <DetailsCard
                title={t("users.cards.abusiveUsers")}
                titleColor="var(--Color-Text-Text-Info, #ff6c50e6)"
              />
              <DetailsCard
                title={t("users.cards.inactiveUsers")}
                titleColor="var(--Color-Text-Text-Warning, #f40)"
              />
            </div>

            {/* Select */}
            <div className="flex items-start gap-5">
              <CustomSelect
                variant="secondary"
                defaultValue={"last7days"}
                options={[
                  { value: "last7days", label: t("users.filters.allUsers") },
                ]}
              />
              <CustomSelect
                variant="secondary"
                placeholder={t("users.filters.sortBy")}
                options={[
                  { value: "last7days", label: t("users.filters.sortBy") },
                ]}
              />
            </div>
          </div>
          {/* Table */}
          <CustomTable
            tableName={t("dashboard.newUpcomingUsers")}
            columns={columns}
            className="!bg-white dark:!bg-transparent"
            data={dummyData}
          />
        </div>
      )}

      {isProfileModalOpen && (
        <UserProfileModal
          onBack={() => setIsProfileModalOpen(false)}
          user={selectedUser}
        />
      )}
    </>
  );
}
