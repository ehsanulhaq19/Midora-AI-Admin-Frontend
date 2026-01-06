"use client";
import { CustomSelect } from "../common/Input/CustomSelect";
import { useTranslation } from '@/hooks/use-language'
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function Subscriptions() {
  const { t } = useTranslation()
  // Dummy data shaped to your reference
  const categories = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const data = [5500, 6200, 7800, 6000, 4800, 3600, 3200];
  const maxVal = Math.max(...data);
  const maxIndex = data.findIndex((v) => v === maxVal);

  const series = [
    {
      name: "Subscriptions",
      data,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      height: 350,
      toolbar: { show: false },
      zoom: { enabled: false },
      dropShadow: {
        enabled: true,
        color: "#6B4392",
        top: 0,
        left: 0,
        blur: 3,
        opacity: 0.2,
      },
    },
    colors: ["#6B4392"],
    // Disable the inline data label (was always showing the peak value)
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 2,
      colors: ["#6B4392"],
    },
    fill: {
      type: "pattern",
      opacity: 0.35,
      colors: ["#CBB5E2"],
      pattern: {
        style: "verticalLines",
        width: 6,
        height: 6,
        strokeWidth: 1.5,
      },
    },
    grid: {
      show: false,
      borderColor: "#E8E2F0",
      strokeDashArray: 0,
      position: "back",
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: false } },
    },
    xaxis: {
      categories,
      labels: {
        style: {
          colors: "var(--Color-Text-Text-Seconary, #1F1740)",
          fontSize: "10px",
          fontFamily: "Poppins",
          fontWeight: 400,
        },
        offsetY: 4,
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      crosshairs: { show: false },
    },
    yaxis: {
      min: 1000,
      max: 11000,
      tickAmount: 11,
      labels: {
        formatter: function (val) {
          return (val / 1000).toFixed(0) + "K";
        },
        style: {
          colors: "var(--Color-Text-Text-Seconary, #1F1740)",
          fontSize: "10px",
          fontFamily: "Poppins",
          fontWeight: 400,
        },
        offsetX: -6,
      },
    },
    markers: {
      size: 0,
      colors: ["#6B4392"],
      strokeColors: "#6B4392",
      strokeWidth: 2,
    },
    annotations: {
      xaxis: [
        {
          x: categories[maxIndex],
          borderColor: "rgba(107, 67, 146, 0.25)",
          strokeDashArray: 0,
          opacity: 1,
        },
      ],
    },
    tooltip: {
      enabled: true,
      y: { formatter: (val) => String(val) },
      style: { fontSize: "10px", fontFamily: "Poppins" },
    },
    legend: { show: false },
  };

  return (
    <div className="flex flex-col p-[23.403px] gap-[30.09px] rounded-[13.373px] bg-[color:var(--tokens-color-surface-surface-neutral)]">
      {/* Header */}
      <div className="flex flex-col justify-center items-start gap-[8.358px]">
        <div className="flex w-full justify-between items-start">
          <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[14px] font-normal leading-[15.045px] tracking-[-0.418px]">
            {t('dashboard.subscriptions')}
          </p>
          <p className="self-start">
            <CustomSelect options={[{ value: "last7days", label: t('dashboard.last7days') }]} />
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full">
        <ReactApexChart options={options} series={series} type="area" height={350} />
      </div>
    </div>
  );
}
