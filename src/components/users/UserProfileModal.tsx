import React from "react";
import HeadingButton from "../ui/heading_button";
import { useTranslation } from "@/hooks/use-language";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import CustomButton from "../common/Button/CustomButton";
import CustomTable from "../common/Table/CustomTable";
import CustomBankCard from "./CustomBankCard";
import EditIcon from "@/icons/edit-icon";

interface UserProfileModalProps {
  user: any | null;
  onBack: () => void;
}

const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  onBack,
}) => {
  // Represent the user as an array with a single object for table consumption
  const userData = user
    ? [
        {
          id: user.id ?? 1,
          name: user.name ?? "",
          email: user.email ?? "",
          subscription: user.subscription ?? "",
          activeSince: user.activeSince ?? "",
          queriesConsumed: user.queriesConsumed ?? 0,
          status: user.status ?? "",
          plan: user.plan ?? "",
          actions: user.actions ?? "",
        },
      ]
    : [];
  const { t } = useTranslation();

  // Example user status
  const status = user?.status || "Paid"; // or user.status from API

  const columns = [
    {
      header: t("admin.columns.email"),
      accessorKey: "email",
      cell: (info: any) => {
        return (
          <span className={`table-content-styles-light`}>
            {info.getValue()}
          </span>
        );
      },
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
  ];

  // Determine color classes
  let colorClass = "";
  let bulletColor = "";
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
    <>
      <div className="mb-[56px]">
        <HeadingButton
          heading={t("users.profile")}
          onBack={onBack}
          showBackButton={true}
        />
      </div>

      <div className=" pt-10 lg:pt-0 flex flex-col md:flex-row items-start justify-between mb-8">
        {/* Users Profile Image and Info */}
        <div className="flex items-start gap-6 relative">
          <div className="w-[84px] h-[84px] rounded-full self-center bg-gray-300 overflow-hidden">
            <img
              src={`https://i.pravatar.cc/150?u=${user?.username || "John"}`}
              alt={user?.name || "John Doe"}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-[#1F1740] w-9 h-9 flex items-center justify-center rounded-[99px] p-[10px] absolute left-[58px] bottom-[4px]">
            <EditIcon stroke="#FFF" />
          </div>

          <div className="flex flex-col md:flex-row gap-4 self-center">
            <div className="flex flex-col gap-2 items-start">
              <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] whitespace-normal text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
                {user?.name || "John Doe"}
              </p>

              <span className="text-[var(--tokens-color-text-text-inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[16px] font-normal leading-[22.4px]">
                @{user?.username || "john"}
              </span>
            </div>
            <div>
              <div
                className={`${colorClass} w-fit flex items-center justify-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] gap-[10px] rounded-2xl`}
              >
                <BulletCircleBlack
                  className="w-[6px] h-[6px]"
                  fill={bulletColor}
                />
                <span className="text-inherit text-[15px] font-medium leading-[20px] font-['Public_Sans']">
                  {status}
                </span>
              </div>
            </div>
          </div>

          {/* Status Button */}
        </div>

        <div className="mt-4 md:mt-0 flex items-start gap-4">
          <CustomButton variant="secondary" className="!w-fit">
            {t("users.notify")}
          </CustomButton>
          <CustomButton variant="third" className="!w-fit">
            {t("users.inactive")}
          </CustomButton>
        </div>
      </div>

      <CustomTable
        tableName={t("dashboard.newUpcomingUsers")}
        columns={columns}
        noPadding={true}
        showBottomBorder={false}
        className="!bg-white dark:!bg-transparent"
        data={userData}
      />

      <p className="border-b-[1px] border-[color:var(--tokens-color-border-border-inactive)] mb-6"></p>

      {/* Payments */}
      <h3 className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[20px] font-semibold leading-[20px] tracking-[-1px] mb-5 dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
        {t("common.payments")}
      </h3>

      <div className="flex flex-col md:flex-row items-stretch gap-12">
        <CustomBankCard />

        <div className="w-px bg-[color:var(--tokens-color-border-border-inactive)]" />

        {/* Payment Details */}
        <div className="flex flex-col gap-[26px]">
          <div className="flex flex-col gap-2">
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("payments.nextPayment")}
            </p>
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[16px] font-normal leading-[22.4px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              22-01-25
            </p>
          </div>

          {/* 2nd */}
          <div className="flex flex-col gap-2">
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("payments.columns.amount")}
            </p>
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[16px] font-normal leading-[22.4px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              $ 57.00
            </p>
          </div>

          {/* Third */}
          <div className="flex flex-col gap-2">
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("payments.totalAmountPaid")}
            </p>
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[16px] font-normal leading-[22.4px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              $ 22,459,33.00
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfileModal;
