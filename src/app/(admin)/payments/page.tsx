"use client";
import CustomTable from "@/components/common/Table/CustomTable";
import HeadingButton from "@/components/ui/heading_button";
import BulletCircleBlack from "@/icons/bullet-circle-black";
import ActionsMenu from "@/components/common/ActionsMenu";
import { useTranslation } from "@/hooks/use-language";
import DetailsCard from "@/components/users/DetailsCard";
import { CustomSelect } from "@/components/common/Input/CustomSelect";
import VisaIcon from "@/icons/visa-icon";
import CustomDrawer from "@/components/ui/CustomDrawer";
import React from "react";
import PaymentDetails from "@/components/payments/PaymentDetails";
import { useTheme } from "@/hooks/use-theme";

// Dummy data for the table
const dummyData = [
  {
    id: 1,
    transactionNumber: "#886949474",
    amount: "$ 12,340.00",
    paymentBy: "Bastian Krueger",
    activeSince: "2022-01-15",
    status: "Successful",
    paymentMethod: "Visa",
    paymentCard: "...9231",
    invoiceId: "2022-01-15",
    actions: "Details",
  },
  {
    id: 2,
    transactionNumber: "#886949474",
    amount: "$ 12,340.00",
    paymentBy: "William Krueger",
    activeSince: "2022-01-15",
    status: "Failed",
    paymentMethod: "Visa",
    paymentCard: "...9231",
    invoiceId: "2022-01-15",
    actions: "Details",
  },
  {
    id: 3,
    transactionNumber: "#886949474",
    amount: "$ 12,340.00",
    paymentBy: "Brock Krueger",
    activeSince: "2022-01-15",
    status: "Incomplete",
    paymentMethod: "Visa",
    paymentCard: "...9231",
    invoiceId: "2022-01-15",
    actions: "Details",
  },
  {
    id: 4,
    transactionNumber: "#886949474",
    amount: "$ 12,340.00",
    paymentBy: "Eren Krueger",
    activeSince: "2022-01-15",
    status: "Pending",
    paymentMethod: "Visa",
    paymentCard: "...9231",
    invoiceId: "2022-01-15",
    actions: "Details",
  },
  {
    id: 5,
    transactionNumber: "#886949474",
    amount: "$ 12,340.00",
    paymentBy: "Jean Krueger",
    activeSince: "2022-01-15",
    status: "Successful",
    paymentMethod: "Visa",
    paymentCard: "...9231",
    invoiceId: "2022-01-15",
    actions: "Details",
  },
];

export default function Payments() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [selectedPayment, setSelectedPayment] = React.useState<any | null>(
    null,
  );

  const columns = [
    {
      header: t("payments.columns.amount"),
      accessorKey: "amount",
      cell: (info: any) => (
        <p className="table-content-styles-light">{info.getValue()}</p>
      ),
    },
    {
      header: t("payments.columns.paymentBy"),
      accessorKey: "paymentBy",
      cell: (info: any) => (
        <div className="flex items-center gap-2">
          <div className="w-[40px] h-[40px]  rounded-full border border-[rgba(0,0,0,0)] bg-gray-300 overflow-hidden">
            <img
              src={`https://i.pravatar.cc/150?u=${info.getValue()}`}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="overflow-hidden text-ellipsis table-content-styles-light">
              {info.getValue()}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: t("payments.columns.activeSince"),
      accessorKey: "activeSince",
      cell: (info: any) => (
        <p className="table-content-styles-light">{info.getValue()}</p>
      ),
    },
    {
      header: t("payments.columns.status"),
      accessorKey: "status",
      cell: (info: any) => {
        let colorClass = "";
        let bulletColor = "";
        const status = info.getValue();
        if (status === "Successful") {
          colorClass =
            "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]";
          bulletColor = "#30D5C8";
        } else if (status === "Failed") {
          colorClass =
            "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]";
          bulletColor = "#f40";
        } else if (status === "Incomplete") {
          colorClass = !isDark
            ? "text-[var(--tokens-color-text-text-primary)] bg-[var(--Color-Surface-Surface-Neutral)]"
            : "text-[var(--tokens-color-text-text-primary)] bg-[var(--Color-Surface-Surface-Button-Inactive)]";
          bulletColor = "rgba(41, 50, 65, 0.90)";
        } else if (status === "Pending") {
          colorClass =
            "text-[var(--Color-Text-Text-Info)] bg-[var(--Color-Surface-Surface-Info)]";
          bulletColor = "rgba(255, 108, 80, 0.90)";
        }

        return (
          <div className={`flex items-start `}>
            <div
              className={`${colorClass} flex items-center justify-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] gap-[10px] rounded-2xl`}
            >
              <BulletCircleBlack
                className="w-[6px] h-[6px]"
                fill={bulletColor}
              />
              <span
                className={`text-inherit overflow-hidden  text-center text-ellipsis font-['Public_Sans'] text-[15px] font-medium leading-[20px]`}
              >
                {t(`payments.statuses.${String(status).toLowerCase()}`)}
              </span>{" "}
            </div>
          </div>
        );
      },
    },
    {
      header: t("payments.columns.paymentMethod"),
      accessorKey: "paymentMethod",
      cell: (info: any) => {
        return (
          <div className="flex gap-2 items-center">
            <span className={`table-content-styles-light`}>
              {info.getValue() === "Visa" && (
                <VisaIcon fill={isDark ? "#fff" : "#000"} />
              )}
            </span>
            <span className={`table-content-styles-light`}>
              {info.row.original.paymentCard}
            </span>
          </div>
        );
      },
    },
    {
      header: t("payments.columns.invoiceId"),
      accessorKey: "invoiceId",
      cell: (info: any) => (
        <p className="table-content-styles-light">{info.getValue()}</p>
      ),
    },
    {
      header: t("payments.columns.actions"),
      accessorKey: "actions",
      cell: (info: any) => {
        return (
          <div className="flex items-start justify-start">
            <ActionsMenu
              className="overflow-hidden truncate text-[#281D1B] text-[15px] leading-[20px] font-normal"
              align="right"
              actions={[
                {
                  label: t("common.details"),
                  onClick: () => {
                    setSelectedPayment(info.row.original);
                    setDrawerOpen(true);
                  },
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
      {/* Your page content here */}
      <div className="mb-[36px]">
        <HeadingButton heading={t("payments.title")} />
      </div>

      {/* Details Card*/}
      <div className="pt-10 lg:pt-0 flex w-full gap-6 flex-wrap items-start justify-between mb-7">
        {/* Cards container */}
        <div className="flex gap-6 flex-wrap flex-1">
          <DetailsCard
            title={t("payments.cards.activePayments")}
            titleColor="var(--Color-Text-Text-Success, #30D5C8)"
          />
          <DetailsCard
            title={t("payments.cards.inactivePayments")}
            titleColor="var(--Color-Text-Text-Brand, #6B4392)"
          />
          <DetailsCard
            title={t("payments.cards.failedPayments")}
            titleColor="var(--Color-Text-Text-Info, #ff6c50e6)"
          />
        </div>

        {/* Select */}
        <div className="flex flex-wrap items-start gap-5">
          <CustomSelect
            variant="secondary"
            mode="date"
            options={[
              { value: "last7days", label: t("payments.filters.date") },
            ]}
          />
          <CustomSelect
            variant="secondary"
            options={[
              { value: "last7days", label: t("payments.filters.allPayments") },
            ]}
          />
          <CustomSelect
            variant="secondary"
            options={[
              { value: "last7days", label: t("payments.filters.status") },
            ]}
          />
          <CustomSelect
            variant="secondary"
            options={[
              {
                value: "last7days",
                label: t("payments.filters.paymentMethod"),
              },
            ]}
          />
        </div>
      </div>

      {/* Table */}
      <CustomTable
        tableName={t("payments.tableName")}
        columns={columns}
        className="!bg-white dark:!bg-transparent"
        data={dummyData}
      />

      {/* Payment Details Drawer */}
      {drawerOpen && (
        <CustomDrawer
          title={t("payments.detailsTitle")}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        >
          <PaymentDetails data={selectedPayment} isDark={isDark} />
        </CustomDrawer>
      )}
    </>
  );
}
