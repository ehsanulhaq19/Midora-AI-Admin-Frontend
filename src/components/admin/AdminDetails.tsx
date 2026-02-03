"use client";

import React from "react";
import { useTranslation } from "@/hooks/use-language";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import { CustomSelect } from "../common/Input/CustomSelect";
import CustomToggle from "../common/Input/CustomToggle";
import CustomButton from "../common/Button/CustomButton";
import EditIcon from "@/icons/edit-icon";
import dayjs from "dayjs";
import localizedFormat from "dayjs/plugin/localizedFormat";

dayjs.extend(localizedFormat);

type Props = {
  user: any | null;
  isDark?: boolean;
};

export default function AdminDetails({ user, isDark }: Props) {
  const { t } = useTranslation();
  const d = user ?? {};
  console.log(d);
  const status = d?.is_active ? "active" : "inactive";

  // Determine color classes
  let colorClass = "";
  let bulletColor = "";
  if (status === "active") {
    colorClass =
      "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]";
    bulletColor = "#30D5C8";
  } else if (status === "inactive") {
    colorClass =
      "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]";
    bulletColor = "#f40";
  } else {
    colorClass =
      "text-[var(--Color-Text-Text-Info)] bg-[var(--Color-Surface-Surface-Info)]";
    bulletColor = "rgba(255,108,80,0.9)";
  }

  return (
    <div className="flex flex-col gap-[36px]">
      <div className="flex items-start gap-6 relative">
        <div className="w-[84px] h-[84px]  rounded-full self-center bg-gray-300 overflow-hidden">
          <img
            src={
              d?.profile_picture
                ? d?.profile_picture
                : "https://www.gravatar.com/avatar/?d=mp"
            }
            alt={user?.name || "John Doe"}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="bg-[#1F1740] dark:bg-white w-9 h-9 flex items-center justify-center rounded-[99px] p-[10px] absolute left-[58px] bottom-[4px]">
          <EditIcon stroke={!isDark ? "#FFF" : "#000"} />
        </div>

        <div className="flex flex-col md:flex-row gap-4 self-center">
          <div className="flex flex-col gap-2 items-start">
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] whitespace-normal text-[24px] font-normal leading-[24px] tracking-[-1.2px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {d?.first_name || "John Doe"} {d?.last_name || ""}
            </p>

            <span className="text-[var(--tokens-color-text-text-inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[16px] font-normal leading-[22.4px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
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
                {status.charAt(0).toUpperCase() + status.slice(1) ||
                  "Successful"}
              </span>
            </div>
          </div>
        </div>

        {/* Status Button */}
      </div>

      <div className="flex flex-col">
        <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[1.4] tracking-[-0.8px] mb-[25px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t("admin.detailsTitle")}
        </p>

        <div className="flex w-full flex-col gap-9">
          <div className="flex gap-4 flex-col sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("admin.columns.email")}
            </p>
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-bold leading-normal dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {d.email ?? d.email ?? "#886949474"}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start sm:items-center">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("admin.columns.status")}
            </p>
            <div
              className={` ${colorClass} flex px-[10px] py-[6px] justify-center items-center gap-[10px] rounded-[16px] border-[1.5px] border-[rgba(0,0,0,0)] `}
            >
              <BulletCircleBlack width="6px" height="6px" fill={bulletColor} />
              <span className="overflow-hidden  text-center truncate font-[Public Sans] text-[15px] font-medium leading-[20px]">
                {status.charAt(0).toUpperCase() + status.slice(1) ||
                  "Successful"}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("admin.columns.activeSince")}
            </p>
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-bold leading-normal dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {d.created_at
                ? dayjs(d.created_at).format("MMM D, YYYY h:mm A")
                : "—"}
            </p>
          </div>

          <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[1.4] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
            {t("admin.permissions.title")}
          </p>

          <CustomSelect
            variant="secondary"
            className="!text-start"
            textStart={true}
            options={[
              { value: "last7days", label: t("admin.permissions.allAccess") },
            ]}
          />

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("admin.notifications.title")}
            </p>

            <div className="flex items-center gap-4">
              <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
                {t("admin.notifications.canSend")}
              </p>
              <CustomToggle checked={true} onChange={() => {}} />
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {t("admin.paymentDetails.title")}
            </p>

            <div className="flex items-center gap-4">
              <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
                {t("admin.paymentDetails.canCheck")}
              </p>
              <CustomToggle checked={true} onChange={() => {}} />
            </div>
          </div>

          <p className="bg-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.10))] border-t-[1px] border-t-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.10))]"></p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CustomButton variant="secondary">Delete</CustomButton>
            <CustomButton variant="third">Edit Access</CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
}
