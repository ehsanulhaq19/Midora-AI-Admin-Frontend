"use client";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import { tArray } from "@/i18n";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const AGE_DATA_DEFAULT = [
  { value: "55%", label: "20–25 years" },
  { value: "17%", label: "26–30 years" },
  { value: "8%", label: "31–40 years" },
  { value: "20%", label: "41–50 years" },
];

import { useTranslation } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";

export default function AgeMetricsChart() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { t } = useTranslation();
  const series = [55, 17, 8, 20];
  // Use translations for labels if present, otherwise fall back to defaults
  const labelsFromI18n = tArray("dashboard.age.labels");
  const labels =
    Array.isArray(labelsFromI18n) && labelsFromI18n.length
      ? labelsFromI18n
      : AGE_DATA_DEFAULT.map((d) => d.label);

  // define slice colors separately so we can compute per-slice dataLabel colors
  const sliceColors = ["#0B8AF6", "#FFEA00", "#3BC29B", "#ffffff"];

  function isLightHex(hex: string) {
    const c = hex.replace("#", "");
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    const brightness = r * 0.299 + g * 0.587 + b * 0.114;
    return brightness > 200;
  }

  let dataLabelColors = sliceColors.map((c) =>
    isLightHex(c) ? "#333" : "#FFFFFF",
  );
  dataLabelColors = dataLabelColors.map((col, idx) => {
    const hex = (sliceColors[idx] || "").toLowerCase();
    if (hex === "#ffea00") return "#FFFFFF";
    return col;
  });

  const displayItems = labels.map((label, i) => ({
    label,
    value: `${series[i]}%`,
  }));

  const options: ApexOptions = {
    chart: { type: "donut", toolbar: { show: false } },
    labels,
    legend: { show: false },
    dataLabels: {
      enabled: true,
      offsetY: 0,
      style: {
        colors: dataLabelColors,
        fontFamily: "Inter",
        fontSize: "12px",
        fontWeight: 400,
      },
      textAnchor: "middle",
      dropShadow: { enabled: false },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "60%",
        },
      },
    },
    colors: sliceColors,
    stroke: { colors: ["transparent"] },
    tooltip: {
      enabled: true,
      theme: isDark ? "dark" : "light",
      style: { fontFamily: "Inter", fontSize: "12px" },
      y: { formatter: (val) => String(val) + "%" },
    },
    // Let the chart size itself to its container. Use Tailwind to make
    // the container responsive instead of forcing a chart width here.
    responsive: [
      {
        breakpoint: 640,
        options: {
          plotOptions: {
            pie: {
              donut: { size: "70%" },
            },
          },
          // reduce the data label font size on small screens
          dataLabels: {
            style: {
              fontSize: "9px",
            },
          },
        },
      },
    ],
  };

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row items-center justify-between">
        <p className="text-[#1F1740] font-Inter text-[15px] font-medium leading-normal whitespace-nowrap mb-4 dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t("dashboard.age.title")}
        </p>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-6">
            {displayItems.map((item, index) => (
              <div key={index} className="flex flex-col items-start">
                <div className="flex items-center gap-2">
                  <BulletCircleBlack
                    className="w-[6px] h-[6px]"
                    fill={isDark ? "#ffffff" : "#1F1740"}
                  />
                  <p className="text-[#1F1740] font-Inter text-[12px] font-medium leading-normal dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
                    {item.value}
                  </p>
                </div>
                <p className="text-[#1F1740] font-Inter text-[10px] font-normal leading-normal dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full flex items-center justify-center mt-6">
        {/* responsive container: smaller on mobile, fixed on larger screens */}
        <div className="w-60 h-60 sm:w-[260px] sm:h-[260px] pt-2">
          <ReactApexChart
            options={options}
            series={series}
            type="donut"
            width="100%"
            height="100%"
          />
        </div>
      </div>
    </div>
  );
}
