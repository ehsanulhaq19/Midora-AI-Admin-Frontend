import CountryProgressBar from "./CountryProgressBar";

import { useTranslation } from '@/hooks/use-language'

export default function UsersByCountry() {
  const { t } = useTranslation()
  return (
    <>
      <div className="pr-6 pl-6 flex items-start w-full justify-between">
        <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Poppins'] text-[18px] font-semibold leading-[26px] tracking-[-0.36px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t('dashboard.usersByCountry')}
        </p>

        <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Poppins'] text-[14px] font-normal leading-[26px] tracking-[-0.28px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t('dashboard.traffic')}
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
