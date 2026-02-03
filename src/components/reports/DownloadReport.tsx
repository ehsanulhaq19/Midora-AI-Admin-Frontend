import ArrowUpIcon from "@/icons/arrow-up";
import { CustomSelect } from "../common/Input/CustomSelect";
import CustomButton from "../common/Button/CustomButton";

export default function DownloadReport({ isDark }: { isDark?: boolean }) {
  return (
    <>
      <div className="flex flex-col gap-9 h-full">
        <div
          className={`flex flex-col sm:flex-row items-start p-3 gap-4 self-stretch rounded-2xl border border-[var(--tokens-color-border-border-inactive,rgba(41,50,65,0.10))] bg-[var(--Color-Surface-Surface-Tertiary,rgba(107,67,146,0.10))] dark:bg-[#303030]`}
        >
          <div className="flex w-[48px] h-[48px] p-[10px] justify-center items-center gap-[10px] aspect-square rounded-2xl bg-[var(--Color-Surface-Surface-Tertiary,rgba(107,67,146,0.10))] dark:bg-[var(--Color-Surface-Surface-Primary)]">
            <ArrowUpIcon color={isDark ? "#79747D" : undefined} />
          </div>

          <div className="flex items-start w-full sm:whitespace-nowrap justify-between flex-col gap-2">
            <p className="self-stretch text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[16px] font-semibold leading-[1.4] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {"Natasha Transactions"}
            </p>
            <p className="self-stretch text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.50))] font-[Poppins] text-[14px] font-normal leading-[1.4] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
              {"PDF"}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))]font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
            Confirm Format
          </p>
          <CustomSelect
            variant="secondary"
            textStart={true}
            options={[{ value: "last7days", label: "PDF" }]}
          />
        </div>

        <div className="flex flex-col w-full sm:flex-row  mt-auto  items-center justify-center gap-4">
          <CustomButton variant="secondary">Generate Report</CustomButton>
          <CustomButton variant="third">Cancel</CustomButton>
        </div>
      </div>
    </>
  );
}
