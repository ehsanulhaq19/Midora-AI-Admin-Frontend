"use client";
import CustomTable from "@/components/common/Table/CustomTable";
import HeadingButton from "@/components/ui/heading_button";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import ActionsMenu from "@/components/common/ActionsMenu";
import { useTranslation } from "@/hooks/use-language";
import { CustomSelect } from "@/components/common/Input/CustomSelect";
import { useState, useCallback } from "react";
import CustomDrawer from "@/components/ui/CustomDrawer";
import AdminDetails from "@/components/admin/AdminDetails";
import { useTheme } from "@/hooks/use-theme";
import DocumentIcon from "@/icons/document-icon";
import CustomButton from "@/components/common/Button/CustomButton";
import GenerateReport from "@/components/reports/generateReport";
import DownloadReport from "@/components/reports/DownloadReport";

interface Reports {
  id: number;
  reportName: string;
  reportType: string;
  creationDate: string;
  createdBy: string;
  actions: string;
}

// Dummy data for the table
const dummyData: Reports[] = [
  {
    id: 1,
    reportName: "Alice Johnson",
    reportType: "Admin",
    creationDate: "2022-01-15",
    createdBy: "alice@example.com",
    actions: "Edit",
  },
  {
    id: 2,
    reportName: "Bob Smith",
    reportType: "Admin",
    creationDate: "2022-01-15",
    createdBy: "alice@example.com",
    actions: "Edit",
  },
];

export default function Admin() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Reports | null>(null);
  const [generateReport, setGenerateReport] = useState(false);

  // Memoized handlers
  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false);
    setGenerateReport(false);
    setSelectedReport(null);
  }, []);

  const handleDownloadReport = useCallback((report: Reports) => {
    setSelectedReport(report);
    setDrawerOpen(true);
  }, []);

  const handleGenerateReport = useCallback(() => {
    setGenerateReport(true);
    setDrawerOpen(true);
  }, []);

  const handleEdit = useCallback((user: Reports) => {
    console.log("Edit", user);
  }, []);

  const handleDelete = useCallback((user: Reports) => {
    console.log("Delete", user);
  }, []);

  const columns = [
    {
      header: t("reports.columns.reportName"),
      accessorKey: "reportName",
      cell: (info: any) => {
        const name = info.getValue();
        return (
          <div className="flex items-center gap-2">
            <DocumentIcon stroke={`${isDark ? "#FFF" : "#1F1740"}`} />
            <span
              className="overflow-hidden
  text-ellipsis
  whitespace-nowrap
  text-[rgba(41,50,65,0.9)]
  font-['Public_Sans']
  text-[15px]
  font-bold
  leading-[20px]
  tracking-[-0.075px]
  dark:text-[var(--Color-Text-Text-Neutral,#FFF)]"
            >
              {name}
            </span>
          </div>
        );
      },
    },
    {
      header: t("reports.columns.reportType"),
      accessorKey: "reportType",
      cell: (info: any) => {
        const type = info.getValue();
        return <span className="table-content-styles-light">{type}</span>;
      },
    },
    {
      header: t("reports.columns.creationDate"),
      accessorKey: "creationDate",
      cell: (info: any) => (
        <span className="table-content-styles-light">{info.getValue()}</span>
      ),
    },
    {
      header: t("reports.columns.createdBy"),
      accessorKey: "createdBy",
      cell: (info: any) => (
        <span className="table-content-styles-light">{info.getValue()}</span>
      ),
    },

    {
      header: t("admin.columns.actions"),
      accessorKey: "actions",
      cell: (info: any) => {
        const user = info.row.original as Reports;
        return (
          <div className="flex items-start justify-start">
            <ActionsMenu
              className="truncate text-[#281D1B] text-[15px] leading-5 font-normal"
              align="right"
              actions={[
                {
                  label: t("common.edit"),
                  onClick: () => handleEdit(user),
                },
                {
                  label: t("common.delete"),
                  onClick: () => handleDelete(user),
                },
                {
                  label: t("reports.download"),
                  onClick: () => handleDownloadReport(user),
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div>
        <div className="mb-9">
          <HeadingButton heading={t("reports.title")} />
        </div>

        <div className="pt-10 lg:pt-0 flex gap-6 flex-wrap items-end justify-end mb-6">
          <div className="flex items-start gap-5 flex-wrap">
            <CustomSelect
              variant="secondary"
              placeholder={t("reports.filters.generatedBy")}
              options={[{ value: "last7days", label: "Last 7 Days" }]}
            />
            <CustomSelect
              variant="secondary"
              mode="dateRange"
              placeholder={t("reports.filters.dateRange")}
              options={[{ value: "last7days", label: "Last 7 Days" }]}
            />
            <CustomSelect
              variant="secondary"
              placeholder={t("reports.filters.allReports")}
              options={[{ value: "last7days", label: "Last 7 Days" }]}
            />
            <CustomSelect
              variant="secondary"
              placeholder={t("reports.filters.sortBy")}
              options={[{ value: "last7days", label: "Last 7 Days" }]}
            />
            <CustomButton
              variant="secondary"
              className="max-h-[47px] max-w-[195px]"
              onClick={handleGenerateReport}
            >
              {t("reports.generateReport")}
            </CustomButton>
          </div>
        </div>

        <CustomTable
          tableName={t("dashboard.newUpcomingUsers")}
          columns={columns}
          className="!bg-white dark:!bg-transparent"
          data={dummyData}
        />
      </div>

      {generateReport && (
        <CustomDrawer
          title={t("reports.generateReport")}
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          <GenerateReport />
        </CustomDrawer>
      )}

      {selectedReport && (
        <CustomDrawer
          title={t("reports.downloadReport")}
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          <DownloadReport isDark={isDark} />
        </CustomDrawer>
      )}
    </>
  );
}
