"use client";
import { useEffect, useRef } from "react";
import ModelComponent from "@/components/model-configuration/modlesComponent";
import HeadingButton from "@/components/ui/heading_button";
import { useTranslation } from "@/hooks/use-language";
import { useServiceProvider } from "@/hooks/use-service-provider";

export default function ModelConfiguration() {
  const { t } = useTranslation();
  const { providers, loading, error, fetchProviders, toggleModelStatus } = useServiceProvider();
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchProviders();
    }
  }, [fetchProviders]);

  return (
    <>
      {/* Heading */}
      <div className="mb-[56px]">
        <HeadingButton heading={t("modelConfiguration.title")} />
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-[24px] p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          <p>{error}</p>
        </div>
      )}

      {/* Model Configuration Info */}
      <div className="mb-[24px] flex w-full items-start justify-between">
        <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[#281D1B] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t("modelConfiguration.model")}
        </p>
        <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[#281D1B] font-[Poppins] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
          {t("common.actions")}
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      )}

      {/* Models Component */}
      {!loading && providers.length > 0 && (
        <ModelComponent 
          providers={providers} 
          onRefresh={fetchProviders}
          onToggleModel={toggleModelStatus}
        />
      )}

      {/* Empty State */}
      {!loading && providers.length === 0 && !error && (
        <div className="text-center py-12">
          <p className="text-gray-600">{t("common.noData") || "No providers found"}</p>
        </div>
      )}
    </>
  );
}
