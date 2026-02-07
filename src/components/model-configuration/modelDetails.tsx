import React, { useState, useEffect } from "react";
import { useTranslation } from '@/hooks/use-language'
import { useServiceProvider } from "@/hooks/use-service-provider";
import CopyIcon from "@/icons/copy-icon";
import CheckIcon from "@/icons/check-icon";
import CustomInput from "../common/Input/CustomInput";
import CustomToggle from "../common/Input/CustomToggle";
import CustomButton from "../common/Button/CustomButton";
import { AiServiceProvider } from "@/api/model-configuration/types";

interface ModelDetailsProps {
  provider: AiServiceProvider | null;
  onClose?: () => void;
  onUpdate?: () => void;
}

export default function ModelDetails({ provider, onClose, onUpdate }: ModelDetailsProps) {
  const { t } = useTranslation()
  const { updateProvider } = useServiceProvider();
  const [apiKey, setApiKey] = useState("");
  const [displayApiKey, setDisplayApiKey] = useState("");
  const [newApiKey, setNewApiKey] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  /**
   * Mask API key by showing only first 4 and last 6 characters.
   */
  const maskApiKey = (key: string): string => {
    if (!key) return "";
    if (key.length > 10) {
      return key.substring(0, 4) + "*".repeat(key.length - 10) + key.substring(key.length - 6);
    }
    return "*".repeat(key.length);
  };

  // Update state when provider changes
  useEffect(() => {
    if (provider) {
      setApiKey(provider.api_key || "");
      setDisplayApiKey(maskApiKey(provider.api_key || ""));
      setNewApiKey("");
      setSystemPrompt(provider.system_prompt || "");
      setEnabled(provider.is_active || false);
      setIsCopied(false);
    }
  }, [provider]);

  const handleCopy = () => {
    // Copy the full API key without masking
    navigator.clipboard.writeText(apiKey);
    setIsCopied(true);
    // Reset the icon after 2 seconds
    setTimeout(() => setIsCopied(false), 2000);
  };

  /**
   * Handle saving provider configuration
   * Updates API key, system prompt, and activation status
   */
  const handleSave = async () => {
    if (!provider) return;

    try {
      setIsSaving(true);
      setSaveError(null);

      // Prepare update payload with only modified fields
      const updateData: Record<string, any> = {};

      // Include is_active status
      if (enabled !== provider.is_active) {
        updateData.is_active = enabled;
      }

      // Only include API key if a new one was provided and is different from current
      if (newApiKey && newApiKey.trim() !== "") {
        updateData.api_key = newApiKey;
      }

      // Only include system prompt if modified
      if (systemPrompt !== provider.system_prompt) {
        updateData.system_prompt = systemPrompt;
      }

      // If no changes, show message
      if (Object.keys(updateData).length === 0) {
        setSaveError("No changes to save");
        return;
      }

      // Call update API
      await updateProvider(provider.uuid, updateData);

      // Close drawer and refresh if callback provided
      if (onUpdate) {
        onUpdate();
      }
      if (onClose) {
        onClose();
      }
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    // Reset to original provider data
    if (provider) {
      setApiKey(provider.api_key || "");
      setDisplayApiKey(maskApiKey(provider.api_key || ""));
      setNewApiKey("");
      setSystemPrompt(provider.system_prompt || "");
      setEnabled(provider.is_active || false);
      setSaveError(null);
    }
    if (onClose) {
      onClose();
    }
  };

  if (!provider) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-gray-500">{t("common.noData") || "No provider selected"}</p>
      </div>
    );
  }

  return (
    <>
      {/* // First */}
      <div className="flex flex-col gap-4 mb-9">
        <p className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t('modelConfiguration.apiKey')}
        </p>

        <CustomInput
          value={displayApiKey}
          onChange={() => {}}
          disabled
          withIcon
          className="dark:!bg-transparent"
          icon={
            <div onClick={handleCopy} className="cursor-pointer">
              {isCopied ? (
                <CheckIcon className="w-6 h-6 text-green-500" />
              ) : (
                <CopyIcon className="w-6 h-6 text-[#000] dark:text-white" />
              )}
            </div>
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
          value={newApiKey}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewApiKey(e.target.value)}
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
            {enabled ? t('modelConfiguration.active') : t('common.inactive')}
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
          value={systemPrompt}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setSystemPrompt(e.target.value)}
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
      <div className="flex flex-col gap-4">
        {/* Error Message */}
        {saveError && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            <p className="text-sm">{saveError}</p>
          </div>
        )}
        
        {/* Buttons */}
        <div className="flex items-center justify-center gap-4">
          <CustomButton 
            variant="secondary" 
            className=""
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? t('common.saving') || 'Saving...' : t('common.save') || 'Save'}
          </CustomButton>
          <CustomButton 
            variant="third" 
            className=""
            onClick={handleCancel}
            disabled={isSaving}
          >
            {t('common.cancel') || 'Cancel'}
          </CustomButton>
        </div>
      </div>
    </>
  );
}
