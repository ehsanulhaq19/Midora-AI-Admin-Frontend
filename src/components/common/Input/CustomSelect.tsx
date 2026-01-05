"use client";

import React from "react";
import { ChevronDown } from "@/icons/chevron-down";

interface Option {
  value: string | number;
  label: string;
}

interface CustomSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: Option[];
  className?: string;
  compact?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  className = "",
  compact = false,
  ...props
}) => {
  return (
    <div
      className={`flex  gap-[10.03px] relative ${className}`}
    >
      <select
        className={`flex items-center gap-1 px-3 py-2 pr-12 rounded-lg border bg-white text-[var(--Color-Text-Text-Seconary,#1F1740)] text-[11.504px] font-['Poppins'] font-normal leading-[15.045px] tracking-[-0.418px] text-center appearance-none w-full cursor-pointer  !focus:outilne-none !focus:border-none`}
        {...props}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="text-[var(--Color-Text-Text-Seconary,#1F1740)] text-[11.504px] font-['Poppins'] font-normal leading-[15.045px] tracking-[-0.418px] text-center !focus:outilne-none !focus:border-none"
          >
            {opt.label}
          </option>
        ))}
      </select>

      {/* Down arrow with 4px gap from text */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-[4px]">
        <ChevronDown className="w-[15.045px] h-[15.045px]" />
      </div>
    </div>
  );
};
