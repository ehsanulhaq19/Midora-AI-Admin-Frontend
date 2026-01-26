"use client";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import AgeMetricsChart from "./AgeMetricsChart";
import UsersByCountry from "./UsersByCountry";
import { useTranslation } from '@/hooks/use-language'

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function UsersFromDifferentAreas() {
  const { t } = useTranslation()

  // dummy sparkline-like values
  const values = Array.from({ length: 40 }, () => Math.floor(10 + Math.random() * 70));

  const series = [
    {
      name: t('users.title'),
      data: values,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 40,
      sparkline: { enabled: true },
      toolbar: { show: false },
    },
    // disable hover color/filter changes
    states: {
      hover: {
        filter: {
          type: 'none',
        },
      },
    },
    plotOptions: {
      bar: {
        columnWidth: "60%",
        distributed: false,
      },
    },
    colors: ["#D1ADF9"],
    dataLabels: { enabled: false },
    tooltip: {
      enabled: true,
      followCursor: true,
      theme: 'light',
      style: { fontSize: '12px', fontFamily: 'Poppins' },
      y: {
        formatter: (val) => String(val),
      },
    },
    xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
    yaxis: { show: false },
    grid: { show: false },
  };

  return (
    <div className="  flex-col rounded-[13.373px] bg-[color:var(--tokens-color-surface-surface-neutral)]">
      <div className="p-6 flex gap-[30.09px]">
        {" "}
        <div className="flex flex-col gap-2 items-start mb-4 w-full">
          <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Poppins'] text-[14px] font-normal leading-[26px] tracking-[-0.28px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
            {t('dashboard.usersFromDifferentAreas')}
          </p>
          <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Public_Sans'] text-[32px] font-bold leading-[32px] tracking-[-0.64px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
            16.5K
          </p>
          <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] font-['Poppins'] text-[14px] font-medium leading-[20px] tracking-[-0.28px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
            {t('dashboard.usersPerMinute')}
          </p>

          <div className="w-full mt-3">
            <div className="w-full h-[48px] bg-transparent">
              <ReactApexChart options={options} series={series} type="bar" height={48} />
            </div>
          </div>
        </div>
      </div>

      {/* Users By Country */}
      <UsersByCountry />
      <AgeMetricsChart />
    </div>
  );
}
