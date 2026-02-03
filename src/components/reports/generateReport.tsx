import CustomButton from "../common/Button/CustomButton";
import CustomInput from "../common/Input/CustomInput";
import { CustomSelect } from "../common/Input/CustomSelect";

export default function GenerateReport() {
  return (
    <>
      <div className="flex flex-col gap-9 h-full">
        <div className="flex flex-col gap-4">
          <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))]font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
            Report Name
          </p>
          <CustomInput className="dark:bg-transparent" placeholder="Enter report name" />
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))]font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
            Date Range
          </p>
          <div className="flex items-center justify-center gap-4">
            <CustomInput className="dark:bg-transparent" placeholder="dd-mm-yyyy" type="date" />
            <CustomInput className="dark:bg-transparent" type="date" useDatePicker placeholder="dd-mm-yyyy" />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))]font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
            Format
          </p>
          <CustomSelect
            variant="secondary"
            textStart={true}
            options={[{ value: "last7days", label: "PDF" }]}
          />
        </div>

        <div className="flex flex-col w-full sm:flex-row mt-auto items-center justify-center gap-4">
          <CustomButton variant="secondary">Generate Report</CustomButton>
          <CustomButton variant="third">Cancel</CustomButton>
        </div>
      </div>
    </>
  );
}
