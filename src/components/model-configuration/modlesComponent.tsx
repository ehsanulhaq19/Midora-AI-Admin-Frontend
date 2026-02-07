import { useTranslation } from "@/hooks/use-language";
import ActionsMenu from "../common/ActionsMenu";
import { useState } from "react";
import CustomDrawer from "../ui/CustomDrawer";
import ModelDetails from "./modelDetails";
import { AiServiceProvider, RelatedModel } from "@/api/model-configuration/types";

const STATUS_STYLES: Record<string, { container: string; dot: string }> = {
  Active: {
    container:
      "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]",
    dot: "bg-[#30D5C8]",
  },
  Inactive: {
    container:
      "text-[var(--Color-Text-Text-Inactive-2,rgba(41,50,65,0.5))] bg-[var(--Color-Surface-Surface-Button-Inactive)]",
    dot: "bg-[rgba(41,50,65,0.5)]",
  },
  Suspended: {
    container:
      "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]",
    dot: "bg-[#f40]",
  },
};

const getStatusKey = (isActive: boolean): "Active" | "Inactive" => {
  return isActive ? "Active" : "Inactive";
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles = STATUS_STYLES[status] ?? STATUS_STYLES.Inactive;

  return (
    <div
      className={`flex items-center gap-[10px] px-[10px] py-[6px] rounded-2xl ${styles.container}`}
    >
      <span className={`w-[6px] h-[6px] rounded-full ${styles.dot}`} />
      <span className="text-[15px] font-medium leading-[20px]">{status}</span>
    </div>
  );
};

interface ModelComponentProps {
  providers: AiServiceProvider[];
  onRefresh?: () => void;
  onToggleModel?: (providerUuid: string, model: RelatedModel) => Promise<void>;
}

export default function ModelComponent({
  providers,
  onRefresh,
  onToggleModel,
}: ModelComponentProps) {
  const { t } = useTranslation();
  const [selectedProvider, setSelectedProvider] = useState<AiServiceProvider | null>(null);
  const [selectedModel, setSelectedModel] = useState<RelatedModel | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loadingModelUuid, setLoadingModelUuid] = useState<string | null>(null);

  const handleToggleModel = async (provider: AiServiceProvider, model: RelatedModel) => {
    setLoadingModelUuid(model.uuid);
    try {
      if (onToggleModel) {
        await onToggleModel(provider.uuid, model);
      }
    } finally {
      setLoadingModelUuid(null);
    }
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedProvider(null);
  };

  const handleProviderUpdate = async () => {
    if (onRefresh) {
      await onRefresh();
    }
  };

  const getProviderIcon = (name: string): string => {
    const iconMap: Record<string, string> = {
      Claude: "/admin/img/claude.svg",
      Anthropic: "/admin/img/claude.svg",
      "Open AI": "/admin/img/openAi.svg",
      OpenAI: "/admin/img/openAi.svg",
      Gemini: "/admin/img/gemini.svg",
      Google: "/admin/img/gemini.svg",
      DeepSeek: "/admin/img/deepseak.svg",
    };
    return iconMap[name] || "/admin/img/openAi.svg";
  };

  return (
    <>
      {providers.map((provider, index) => (
        <div key={provider.uuid ?? index}>
          {/* Row */}
          <div
            className={`w-full cursor-pointer py-6
                       border-t border-b
                       border-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.1))] ${selectedProvider?.uuid === provider.uuid ? "bg-[#F4F5F5] dark:bg-[var(--tokens-color-surface-surface-neutral)]  p-4 rounded-2xl my-4" : ""}`}
            onClick={() =>
              setSelectedProvider(
                selectedProvider?.uuid === provider.uuid ? null : provider
              )
            }
          >
            <div
              className={`flex items-center justify-between ${selectedProvider?.uuid === provider.uuid ? "bg-[#EAEBEC] dark:bg-[var(--tokens-color-surface-surface-neutral)]  rounded-xl px-3 py-2" : ""}`}
            >
              <div className="flex items-center gap-4 ">
                <img
                  src={provider.image_path || getProviderIcon(provider.name)}
                  alt={provider.name}
                  className="h-[36px] w-[36px]"
                />
                <p
                  className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))]
                            font-[Poppins] text-[16px] font-medium
                            leading-[16px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)] "
                >
                  {provider.name}
                </p>
              </div>

              <div className="flex items-center justify-center gap-8">
                {selectedProvider?.uuid === provider.uuid && (
                  <>
                    <StatusBadge status={getStatusKey(provider.is_active)} />
                  </>
                )}
                <div onClick={(e) => e.stopPropagation()}>
                  <ActionsMenu
                    align="right"
                    actions={[
                      {
                        label: t("common.details"),
                        onClick: () => {
                          setSelectedProvider(provider);
                          setDrawerOpen(true);
                        },
                      },
                      // {
                      //   label: t("common.delete"),
                      //   onClick: () => console.log("Delete", provider),
                      // },
                    ]}
                  />
                </div>
              </div>
            </div>
            {/* Expanded content */}
            {selectedProvider?.uuid === provider.uuid && (
              <div
                className="pt-4
                            border-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.1))]"
              >
                {provider.related_models && provider.related_models.length > 0 ? (
                  provider.related_models.map((model, modelIndex) => (
                    <div
                      className="flex items-center my-5 justify-between"
                      key={modelIndex}
                    >
                      {/* Model Name */}
                      <p
                        onClick={(e) => e.stopPropagation()}
                        className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-medium leading-[16px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
                      >
                        {model.model_name}
                      </p>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="px-[10px] py-[6px] flex items-center justify-center rounded-[16px] border-[1.5px] border-[rgba(0,0,0,0)] bg-[var(--Color-Surface-Surface-Neutral,rgba(41,50,65,0.05))] overflow-hidden text-center text-ellipsis text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-normal leading-[19.6px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
                        >
                          {getStatusKey(model.is_active)}
                        </button>
                        <button
                          disabled={loadingModelUuid === model.uuid}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleModel(provider, model);
                          }}
                          className={`
                            flex items-center justify-center gap-[10px]
                            px-[10px] py-[6px]
                            rounded-[16px] border-[1.5px] border-[rgba(0,0,0,0)]
                            overflow-hidden text-center text-ellipsis
                            font-[Poppins] text-[14px] font-normal leading-[19.6px]
                            transition-colors duration-200
                            ${
                              loadingModelUuid === model.uuid
                                ? "opacity-60 cursor-not-allowed"
                                : ""
                            }
                            ${
                              model.is_active
                                ? "bg-[var(--Color-Surface-Surface-Error,rgba(255,68,0,0.3))] text-[var(--Color-Text-Text-Warning,#F40)] hover:bg-[rgba(255,68,0,0.5)]"
                                : "bg-[var(--Color-Surface-Surface-Success,rgba(48,213,200,0.3))] text-[var(--Color-Text-Text-Success,#30D5C8)] hover:bg-[rgba(48,213,200,0.5)]"
                            }
                          `}
                        >
                          {loadingModelUuid === model.uuid ? (
                            <span className="inline-block w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
                          ) : (
                            model.is_active ? t("common.deactivate") || "Deactivate" : t("common.activate") || "Activate"
                          )}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500">{t("common.noModels") || "No models available"}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
      {drawerOpen && (
        <CustomDrawer
          title={t("common.details")}
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          <ModelDetails 
            provider={selectedProvider} 
            onClose={handleDrawerClose}
            onUpdate={handleProviderUpdate}
          />
        </CustomDrawer>
      )}
    </>
  );
}
