import React, { useState } from "react";
import CopyIcon from "@/icons/copy-icon";
import CustomInput from "../common/Input/CustomInput";
import CustomToggle from "../common/Input/CustomToggle";
import CustomButton from "../common/Button/CustomButton";

export default function ModelDetails() {
  const [apiKey, setApiKey] = useState("2jh48*************32573bn2");
  const [enabled, setEnabled] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    alert("Copied to clipboard!"); // optional
  };

  return (
    <>
      {/* // First */}
      <div className="flex flex-col gap-4 mb-9">
        <p className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
          API Key
        </p>

        <CustomInput
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          withIcon
          icon={
            <CopyIcon
              className="w-6 h-6 text-[#000] cursor-pointer"
              onClick={handleCopy}
            />
          }
          placeholder="2jh48*************32573bn2"
        />
      </div>
      {/* // Second */}
      <div className="flex flex-col gap-4 mb-9">
        <p className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
          Add New API
        </p>

        <CustomInput placeholder="Type or paste API key" />
      </div>

      {/* Third */}
      <div className="flex items-start justify-between w-full  mb-9">
        <p /* Tailwind equivalent */
          className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[14px] font-normal leading-[19.6px]"
        >
          Service Provider
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className="text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] font-[Poppins] text-[14px] font-normal leading-[19.6px]">
            Active
          </span>
          <CustomToggle checked={enabled} onChange={setEnabled} />
        </div>
      </div>

      {/* Fourth */}
      <div className="flex flex-col gap-4  w-full  mb-9">
        <p className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
          System Prompt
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
    border-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.1))]
    text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))]
    font-[Poppins]
    text-[16px]
    text-[#000]
    font-normal
    leading-[22.4px]
    resize-none
    focus:outline-none
  "
          placeholder="Type or paste API key"
        ></textarea>
      </div>

      {/* Fifth */}
      <div className="flex items-center justify-center gap-4">
        <CustomButton variant="secondary" className="">
          Save
        </CustomButton>
         <CustomButton variant="third" className="">
          Cancel
        </CustomButton>
      </div>
    </>
  );
}
