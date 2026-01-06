import AgeMetricsChart from "./AgeMetricsChart";
import UsersByCountry from "./UsersByCountry";

export default function UsersFromDifferentAreas() {
  return (
    <div className="  flex-col rounded-[13.373px] bg-[color:var(--tokens-color-surface-surface-neutral)]">
      <div className="p-6 flex gap-[30.09px]">
        {" "}
        <div className="flex flex-col gap-2 items-start mb-4">
          <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[14px] font-normal leading-[26px] tracking-[-0.28px]">
            Users From different areas
          </p>
          <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Public_Sans'] text-[32px] font-bold leading-[32px] tracking-[-0.64px]">
            16.5K
          </p>
          <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[14px] font-medium leading-[20px] tracking-[-0.28px]">
            Users Per Minute
          </p>
          <p>Here Chart Will Appear</p>
        </div>
      </div>

      {/* Users By Country */}
      <UsersByCountry />
      <AgeMetricsChart />
    </div>
  );
}
