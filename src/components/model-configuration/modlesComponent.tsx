import { useTranslation } from "@/hooks/use-language";
import ActionsMenu from "../common/ActionsMenu";
import { useState } from "react";
import CustomDrawer from "../ui/CustomDrawer";
import ModelDetails from "./modelDetails";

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

export default function ModelComponent({ modelConfigurationData }: any) {
  const { t } = useTranslation();
  const [selectedModel, setSelectedModel] = useState<any>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {modelConfigurationData.map((model: any, index: number) => (
        <div key={model.id ?? index}>
          {/* Row */}
          <div
            className={`w-full cursor-pointer py-6
                       border-t border-b
                       border-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.1))] ${selectedModel === model.id ? "bg-[#F4F5F5] dark:bg-[var(--tokens-color-surface-surface-neutral)]  p-4 rounded-2xl my-4" : ""}`}
            onClick={() =>
              setSelectedModel(selectedModel === model.id ? null : model.id)
            }
          >
            <div
              className={`flex items-center justify-between ${selectedModel === model.id ? "bg-[#EAEBEC] dark:bg-[var(--tokens-color-surface-surface-neutral)]  rounded-xl px-3 py-2" : ""}`}
            >
              <div className="flex items-center gap-4 ">
                <img
                  src={model.icon}
                  alt={model.model}
                  className="h-[36px] w-[36px]"
                />
                <p
                  className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))]
                            font-[Poppins] text-[16px] font-medium
                            leading-[16px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)] "
                >
                  {model.model}
                </p>
              </div>

              <div className="flex items-center justify-center gap-8">
                {selectedModel === model.id && (
                  <>
                    <StatusBadge status={model.status} />
                  </>
                )}
                <div onClick={(e) => e.stopPropagation()}>
                  <ActionsMenu
                    align="right"
                    actions={[
                      {
                        label: t("common.details"),
                        onClick: () => setDrawerOpen((prev) => !prev),
                      },
                      {
                        label: t("common.delete"),
                        onClick: () => console.log("Delete", model),
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
            {/* Expanded content */}
            {selectedModel === model.id && (
              <div
                className="pt-4
                            border-[var(--Color-Border-Border-Inactive,rgba(41,50,65,0.1))]"
              >
                {model.subModels.map((subModel: any, subIndex: number) => (
                  <div
                    className="flex items-center my-5 justify-between"
                    key={subIndex}
                  >
                    {/* Sub Model Name */}
                    <p
                      onClick={(e) => e.stopPropagation()}
                      className="text-[var(--tokens-color-text-text-primary,rgba(41,50,65,0.9))] font-[Poppins] text-[16px] font-medium leading-[16px] tracking-[-0.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
                    >
                      {subModel.name}
                    </p>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="px-[10px] py-[6px] flex items-center justify-center rounded-[16px] border-[1.5px] border-[rgba(0,0,0,0)] bg-[var(--Color-Surface-Surface-Neutral,rgba(41,50,65,0.05))] overflow-hidden text-center text-ellipsis text-[var(--Color-Text-Text-Secondary,#1F1740)] font-[Poppins] text-[14px] font-normal leading-[19.6px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
                      >
                        {subModel.status}
                      </button>
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="
  flex items-center justify-center gap-[10px]
  px-[10px] py-[6px]
  rounded-[16px] border-[1.5px] border-[rgba(0,0,0,0)]
  bg-[var(--Color-Surface-Surface-Error,rgba(255,68,0,0.3))]
  overflow-hidden text-[var(--Color-Text-Text-Warning,#F40)] text-center text-ellipsis
  font-[Poppins] text-[14px] font-normal leading-[19.6px]
"
                      >
                        {t("common.delete")}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
      {drawerOpen && (
        <CustomDrawer
          title={t('common.details')}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        >
          <ModelDetails />
        </CustomDrawer>
      )}
    </>
  );
}
