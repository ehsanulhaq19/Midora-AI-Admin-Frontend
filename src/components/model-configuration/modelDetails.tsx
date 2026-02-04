import React, { useState } from "react";
import { useTranslation } from '@/hooks/use-language'
import CopyIcon from "@/icons/copy-icon";
import CustomInput from "../common/Input/CustomInput";
import CustomToggle from "../common/Input/CustomToggle";
import CustomButton from "../common/Button/CustomButton";

export default function ModelDetails() {
  const { t } = useTranslation()
  const [apiKey, setApiKey] = useState("2jh48*************32573bn2");
  const [enabled, setEnabled] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    alert(t('modelConfiguration.copiedToClipboard'));
  };

  return (
    <>
      {/* // First */}
      <div className="flex flex-col gap-4 mb-9">
        <p className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t('modelConfiguration.apiKey')}
        </p>

        <CustomInput
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          withIcon
          className="dark:!bg-transparent"
          icon={
            <CopyIcon
              className="w-6 h-6 text-[#000] dark:text-white cursor-pointer"
              onClick={handleCopy}
            />
          }
          placeholder={t('modelConfiguration.apiKeyPlaceholder')}
        />
      </div>
      {/* // Second */}
      <div className="flex flex-col gap-4 mb-9">
        <p className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t('modelConfiguration.addNewApi')}
        </p>

        <CustomInput
          placeholder={t('modelConfiguration.typeOrPasteApi')}
          className="dark:!bg-transparent"
        />
      </div>

      {/* Third */}
      <div className="flex items-start justify-between w-full  mb-9">
        <p /* Tailwind equivalent */
          className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[14px] font-normal leading-[19.6px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
        >
          {t('modelConfiguration.serviceProvider')}
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[14px] font-normal leading-[19.6px]">
            {t('modelConfiguration.active')}
          </span>
          <CustomToggle checked={enabled} onChange={setEnabled} />
        </div>
      </div>

      {/* Fourth */}
      <div className="flex flex-col gap-4  w-full  mb-9">
        <p className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins]  text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t('modelConfiguration.systemPrompt')}
        </p>

        <textarea
          className="
    flex
    h-[253px]
    px-[24px] py-[12px]
    items-start
    gap-[12px]
    w-full
    rounded-[12px]
    border
    border-[var(--tokens-color-border-border-inactive,rgba(41,50,65,0.1))]
    text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))]
    font-[Poppins]
    text-[16px]
    text-[#000]
    font-normal
    dark:!bg-transparent
    leading-[22.4px]
    resize-none
    focus:outline-none
  "
          placeholder={t('modelConfiguration.typeOrPasteApi')}
        ></textarea>
      </div>

      {/* Fifth */}
      <div className="flex items-center justify-center gap-4">
        <CustomButton variant="secondary" className="">
          {t('common.save')}
        </CustomButton>
        <CustomButton variant="third" className="">
          {t('common.cancel')}
        </CustomButton>
      </div>
    </>
  );
}
