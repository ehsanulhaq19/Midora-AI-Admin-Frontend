import CountryProgressBar from "./CountryProgressBar";

export default function UsersByCountry() {
  return (
    <>
      <div className="pr-6 pl-6 flex items-start w-full justify-between">
        <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[18px] font-semibold leading-[26px] tracking-[-0.36px]">
          Users By Country
        </p>

        <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[14px] font-normal leading-[26px] tracking-[-0.28px]">
          Traffic
        </p>
      </div>
      {/* Parent of progress bars */}
      <div className="flex flex-col items-start gap-[18px] py-[24px] pl-[24px] pr-[24px]">
        <CountryProgressBar />
        <CountryProgressBar />
        <CountryProgressBar />
        <CountryProgressBar />
      </div>
    </>
  );
}
