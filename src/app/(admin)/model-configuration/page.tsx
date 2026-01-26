"use client";
import ModelComponent from "@/components/model-configuration/modlesComponent";
import HeadingButton from "@/components/ui/heading_button";
import { useTranslation } from "@/hooks/use-language";

const modelConfigurationData = [
  {
    id: 1,
    model: "Claude",
    icon: "/admin/img/claude.svg",
    status: "Active",
    subModels: [
      { name: "Sonnet 4", status: "Active" },
      { name: "Camelia", status: "Inactive" },
    ],
  },
  {
    id: 2,
    model: "Open AI",
    icon: "/admin/img/openAi.svg",
    status: "Inactive",
    subModels: [
      { name: "Gpt 4", status: "Active" },
      { name: "Gpt 5", status: "Inactive" },
    ],
  },
  {
    id: 3,
    model: "Gemini",
    icon: "/admin/img/gemini.svg",
    status: "Active",
    subModels: [
      { name: "Gemini 2.5", status: "Active" },
      { name: "Gemini 3.5", status: "Inactive" },
    ],
  },
  {
    id: 4,
    model: "DeepSeek",
    icon: "/admin/img/deepseak.svg",
    status: "Inactive",
    subModels: [
      { name: "DeepSeek 2.1", status: "Active" },
      { name: "DeepSeek 3.1", status: "Inactive" },
    ],
  },
];

export default function ModelConfiguration() {
  const { t } = useTranslation();

  return (
    <>
      {/* Heading */}
      <div className="mb-[56px]">
        <HeadingButton heading={t("modelConfiguration.title")} />
      </div>

      {/* Model Configuration Info */}
      <div className="mb-[24px] flex w-full items-start justify-between">
        <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[#281D1B] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t("modelConfiguration.model")}
        </p>
        <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[#281D1B] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t("common.actions")}
        </p>
      </div>

      {/* Models Component */}
      <ModelComponent modelConfigurationData={modelConfigurationData} />
    </>
  );
}
