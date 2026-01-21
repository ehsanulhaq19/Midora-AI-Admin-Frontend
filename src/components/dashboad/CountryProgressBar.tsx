import { ChevronDown } from "@/icons/chevron-down";
import UsCountry from "@/icons/us-country";

export default function CountryProgressBar({
  value = "70K",
  country = "United States",
  progress = 30,
}) {
  const isPositive = progress > 25;

  const statusColor = isPositive
    ? "text-[var(--light-solid-color-success-success-500-base,#28C76F)]"
    : "text-[var(--light-solid-color-danger-danger-500-base,#EA5455)]";

  const chevronRotation = isPositive ? "rotate-180" : "";

  return (
    <div className="flex items-center gap-4 w-full">
      <UsCountry />

      <div className="flex flex-col gap-[0.5px] min-w-[120px]">
        <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Public_Sans'] text-[15px] font-semibold leading-[21px] [font-feature-settings:'liga'_off,'clig'_off] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {value}
        </p>
        <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Public_Sans'] text-[13px] font-normal leading-[20px] [font-feature-settings:'liga'_off,'clig'_off] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {country}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full h-[6px] rounded-full bg-[rgba(107,67,146,0.15)] overflow-hidden">
        <div
          className="h-full rounded-full bg-[var(--premitives-color-brand-purple-1000)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Status */}
      <div className="flex items-center justify-center gap-1">
        <ChevronDown
          className={`w-[20px] h-[20px] transition-transform ${chevronRotation} ${statusColor}`}
        />
        <p
          className={`font-['Public_Sans'] text-[15px] font-semibold leading-[21px] [font-feature-settings:'liga'_off,'clig'_off] ${statusColor}`}
        >
          {progress}%
        </p>
      </div>
    </div>
  );
}
