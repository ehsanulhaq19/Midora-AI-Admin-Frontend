"use client";

import React from "react";
import ArrowUpIcon from "@/icons/arrow-up";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import VisaIcon from "@/icons/visa-icon";

export type PaymentData = {
  amount?: string;
  paymentBy?: string;
  activeSince?: string;
  status?: string;
  paymentMethod?: string;
  paymentCard?: string;
  invoiceId?: string;
  transactionNumber?: string;
  transactionDate?: string;
  sentBy?: string;
  subAmount?: string;
  bankFee?: string;
  totalAmount?: string;
};

type Props = {
  data?: PaymentData | null;
  isDark?: boolean;
};

export default function PaymentDetails({ data, isDark }: Props) {
  const d = data ?? {};

  return (
    <div className="flex flex-col gap-[36px]">
      <div
        className={`flex flex-col sm:flex-row items-start p-3 gap-4 self-stretch rounded-2xl border border-[var(--tokens-color-border-border-inactive,rgba(41,50,65,0.10))] bg-[var(--Color-Surface-Surface-Tertiary,rgba(107,67,146,0.10))]`}
      >
        <div className="flex w-[48px] h-[48px] p-[10px] justify-center items-center gap-[10px] aspect-square rounded-2xl bg-[var(--Color-Surface-Surface-Tertiary,rgba(107,67,146,0.10))]">
          <ArrowUpIcon  color={isDark ? "#79747D" : undefined} />
        </div>

        <div className="flex items-start w-full sm:whitespace-nowrap justify-between flex-col gap-2">
          <p className="self-stretch text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[1.4] tracking-[-0.8px]">
            {"Successfully paid for monthly subscription"}
          </p>
          <p className="self-stretch text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
            {d.paymentBy ?? "Successfully paid"}
          </p>
        </div>

        <div className="flex w-full sm:justify-end">
          <p className="text-[var(--Color-Text-Text-Brand,#6B4392)] font-[Poppins] text-[16px] font-semibold leading-[1.4] tracking-[-0.8px]">
            {d.amount ?? "$57.00"}
          </p>
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[1.4] tracking-[-0.8px] mb-[25px]">
          Transaction Details
        </p>

        <div className="flex w-full flex-col gap-9">
          <div className="flex gap-4 flex-col sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
              Transaction Number
            </p>
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-bold leading-normal">
              {d.transactionNumber ?? d.invoiceId ?? "#886949474"}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start sm:items-center">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
              Status
            </p>
            <div className="flex px-[10px] py-[6px] justify-center items-center gap-[10px] rounded-[16px] border-[1.5px] border-[rgba(0,0,0,0)] bg-[var(--Color-Surface-Surface-Success,rgba(40,199,162,0.20))]">
              <BulletCircleBlack
                width="6px"
                height="6px"
                fill={d.status === "Successful" ? "#30D5C8" : "#ccc"}
              />
              <span className="overflow-hidden text-[var(--Color-Text-Text-Success,#30D5C8)] text-center truncate font-[Public Sans] text-[15px] font-medium leading-[20px]">
                {d.status ?? "Successful"}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
              Transaction Date
            </p>
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-bold leading-normal">
              {d.transactionDate ?? "Aug 28, 2023 2:40 PM"}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start sm:items-center">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
              Sent By
            </p>
            <p className="overflow-hidden text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] truncate font-[Public Sans] text-[15px] font-normal leading-[20px] tracking-[-0.075px]">
              {d.sentBy ?? d.paymentBy ?? "Sophia Chen"}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
              Sub Amount
            </p>
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-bold leading-normal">
              {d.subAmount ?? d.amount ?? "$57.00"}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
              Bank Fee
            </p>
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-bold leading-normal">
              {d.bankFee ?? "$2.00"}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start sm:items-center">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4]">
              Payment Method
            </p>
            <div className="flex items-center gap-[2px] justify-center">
              {d.paymentMethod === "Visa" && (
                <VisaIcon fill={isDark ? "#fff" : "#000"} />
              )}
              <p className="overflow-hidden text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] truncate font-[Public Sans] text-[15px] font-normal leading-[20px] tracking-[-0.075px]">
                {d.paymentCard ?? "...9231"}
              </p>
            </div>
          </div>

          <p className="bg-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.10))] border-t-[1px] border-t-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.10))]"></p>

          <div className="flex flex-col gap-4 sm:flex-row justify-between items-start mb-9">
            <p className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[16px] font-semibold leading-[1.4] tracking-[-0.8px]">
              Total Amount
            </p>
            <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-bold leading-normal">
              {d.totalAmount ?? d.amount ?? "$59.00"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
