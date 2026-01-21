import MasterCardIcon from "@/icons/masterCard";
import React from "react";

export default function CustomBankCard({
  title = "Monthly Payment",
  amount = "$57.00",
  cardType = "Mastercard",
  cardNumber = "5282 **** **** 1289",
  cardDate = "09/25",
}) {
  return (
    <div className="rounded-[30px]  md:min-w-[389px] max-w-[389px] min-h-[224px] max-h-[224px] relative overflow-hidden bg-[#E0D8FD] dark:bg-[#281E44]">
      <div
        className="absolute right-0 top-0 w-full h-[120px] bg-[#C9C3E4] dark:bg-[#221C3D]"
        style={{ clipPath: "ellipse(38% 70% at 88% 0%)" }}
      />
      {/* Clipped background */}
      <div
        className="absolute bottom-0 left-0 w-full h-[120px] bg-[#C9C3E4] dark:bg-[#221C3D]"
        style={{ clipPath: "ellipse(38% 70% at 12% 100%)" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full text-gray-700">
        {/* Top row */}
        <div className="flex items-start justify-between px-6 pt-6">
          <div className="text-[var(--Color-Text-Text-Brand,#6B4392)] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
            {title}
          </div>
          <MasterCardIcon />
        </div>

        {/* Amount */}
        <div className="px-6 pt-1 text-[24px] font-[Poppins] font-normal leading-[24px] tracking-[-1.2px] text-[var(--Color-Text-Text-Brand,#6B4392)]">
          {amount}
        </div>

        {/* Bottom text */}
        <div className="mt-[100px] px-6 pb-4 flex justify-between items-end">
          <div className="text-[16px] font-[Poppins] font-semibold tracking-[-0.8px] text-[var(--Color-Text-Text-Brand,#6B4392)]">
            {cardNumber}
          </div>
          <div className="text-[16px] font-[Poppins] font-semibold tracking-[-0.8px] text-[var(--Color-Text-Text-Brand,#6B4392)]">
            {cardDate}
          </div>
        </div>
      </div>
    </div>
  );
}
